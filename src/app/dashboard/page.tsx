'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import { Button, Input } from '@/components/ui'
import { Profile, Link as LinkType } from '@/types/database'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Trash2, GripVertical, LogOut, ExternalLink, User as UserIcon } from 'lucide-react'
import Link from 'next/link'
import {
    DndContext,
    closestCenter,
    KeyboardSensor,
    PointerSensor,
    useSensor,
    useSensors,
    DragEndEvent
} from '@dnd-kit/core'
import {
    arrayMove,
    SortableContext,
    sortableKeyboardCoordinates,
    verticalListSortingStrategy,
    useSortable
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'

function SortableLinkCard({ link, onDelete }: { link: LinkType, onDelete: (id: string) => void }) {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
    } = useSortable({ id: link.id })

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
    }

    return (
        <div
            ref={setNodeRef}
            style={style}
            className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-4 group"
        >
            <div {...attributes} {...listeners} className="cursor-grab text-white/20 group-hover:text-white/40 transition-colors">
                <GripVertical size={20} />
            </div>
            <div className="flex-1 space-y-1">
                <h3 className="text-white font-medium">{link.title}</h3>
                <p className="text-white/40 text-sm truncate">{link.url}</p>
            </div>
            <button
                onClick={() => onDelete(link.id)}
                className="p-2 text-white/20 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-all"
            >
                <Trash2 size={18} />
            </button>
        </div>
    )
}

export default function Dashboard() {
    const [profile, setProfile] = useState<Profile | null>(null)
    const [links, setLinks] = useState<LinkType[]>([])
    const [loading, setLoading] = useState(true)
    const [newLink, setNewLink] = useState({ title: '', url: '' })
    const supabase = createClient()
    const router = useRouter()

    const sensors = useSensors(
        useSensor(PointerSensor),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        })
    )

    useEffect(() => {
        const fetchData = async () => {
            const { data: { session } } = await supabase.auth.getSession()
            if (!session) {
                router.push('/auth/login')
                return
            }

            const { data: profileData } = await supabase
                .from('profiles')
                .select('*')
                .eq('id', session.user.id)
                .single()

            const { data: linksData } = await supabase
                .from('links')
                .select('*')
                .eq('profile_id', session.user.id)
                .order('order_index')

            setProfile(profileData)
            setLinks(linksData || [])
            setLoading(false)
        }

        fetchData()
    }, [])

    const handleAddLink = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!profile) return

        const { data, error } = await supabase
            .from('links')
            .insert({
                profile_id: profile.id,
                title: newLink.title,
                url: newLink.url,
                order_index: links.length
            })
            .select()
            .single()

        if (!error && data) {
            setLinks([...links, data])
            setNewLink({ title: '', url: '' })
        }
    }

    const handleDeleteLink = async (id: string) => {
        const { error } = await supabase
            .from('links')
            .delete()
            .eq('id', id)

        if (!error) {
            setLinks(links.filter(l => l.id !== id))
        }
    }

    const handleDragEnd = async (event: DragEndEvent) => {
        const { active, over } = event

        if (over && active.id !== over.id) {
            const oldIndex = links.findIndex((l) => l.id === active.id)
            const newIndex = links.findIndex((l) => l.id === over.id)

            const newLinks = arrayMove(links, oldIndex, newIndex)
            setLinks(newLinks)

            const updates = newLinks.map((link, index) => ({
                id: link.id,
                order_index: index,
                profile_id: profile?.id,
                title: link.title,
                url: link.url
            }))

            await supabase.from('links').upsert(updates)
        }
    }

    const handleLogout = async () => {
        await supabase.auth.signOut()
        router.push('/auth/login')
    }

    if (loading) return (
        <div className="min-h-screen flex items-center justify-center bg-[#0a0a0c]">
            <div className="w-8 h-8 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
        </div>
    )

    return (
        <div className="min-h-screen bg-[#0a0a0c] text-white">
            <nav className="border-b border-white/5 bg-white/[0.02] backdrop-blur-xl sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                            <span className="font-bold">E-Z</span>
                        </div>
                        <h1 className="font-bold text-lg hidden sm:block">Dashboard</h1>
                    </div>

                    <div className="flex items-center gap-4">
                        <Link href={`/${profile?.username}`} className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-indigo-500/10 text-indigo-400 hover:bg-indigo-500/20 transition-all text-sm font-medium">
                            <ExternalLink size={16} />
                            View Bio
                        </Link>
                        <button onClick={handleLogout} className="p-2 text-white/40 hover:text-white transition-colors">
                            <LogOut size={20} />
                        </button>
                    </div>
                </div>
            </nav>

            <main className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="space-y-8">
                    <section className="p-6 rounded-3xl bg-white/5 border border-white/10 space-y-6">
                        <div className="flex items-center gap-4">
                            <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center text-white/20 overflow-hidden">
                                {profile?.avatar_url ? (
                                    <img src={profile.avatar_url} alt="Avatar" className="w-full h-full object-cover" />
                                ) : (
                                    <UserIcon size={32} />
                                )}
                            </div>
                            <div className="flex-1">
                                <h2 className="text-xl font-bold">{profile?.display_name || 'Your Name'}</h2>
                                <p className="text-white/40 text-sm">@{profile?.username}</p>
                            </div>
                            <Button variant="secondary" className="px-4 py-2 text-sm">Edit Profile</Button>
                        </div>
                    </section>

                    <section className="space-y-4">
                        <div className="flex items-center justify-between">
                            <h2 className="text-xl font-bold">Your Links</h2>
                            <span className="text-white/40 text-sm">{links.length} Links</span>
                        </div>

                        <form onSubmit={handleAddLink} className="p-4 rounded-2xl bg-indigo-500/5 border border-indigo-500/20 gap-4 flex flex-col sm:flex-row">
                            <div className="flex-1 space-y-2">
                                <Input
                                    placeholder="Title (e.g. My Website)"
                                    value={newLink.title}
                                    onChange={e => setNewLink({ ...newLink, title: e.target.value })}
                                    required
                                />
                                <Input
                                    placeholder="URL (e.g. https://example.com)"
                                    value={newLink.url}
                                    onChange={e => setNewLink({ ...newLink, url: e.target.value })}
                                    required
                                />
                            </div>
                            <Button type="submit" className="sm:h-auto py-3">
                                <Plus size={20} className="mr-2" />
                                Add Link
                            </Button>
                        </form>

                        <div className="space-y-3">
                            <DndContext
                                sensors={sensors}
                                collisionDetection={closestCenter}
                                onDragEnd={handleDragEnd}
                            >
                                <SortableContext
                                    items={links.map(l => l.id)}
                                    strategy={verticalListSortingStrategy}
                                >
                                    <AnimatePresence initial={false}>
                                        {links.map((link) => (
                                            <motion.div
                                                key={link.id}
                                                initial={{ opacity: 0, height: 0 }}
                                                animate={{ opacity: 1, height: 'auto' }}
                                                exit={{ opacity: 0, height: 0 }}
                                            >
                                                <SortableLinkCard
                                                    link={link}
                                                    onDelete={handleDeleteLink}
                                                />
                                            </motion.div>
                                        ))}
                                    </AnimatePresence>
                                </SortableContext>
                            </DndContext>
                        </div>
                    </section>
                </div>

                <div className="hidden lg:block sticky top-24 h-[600px] border-[12px] border-white/5 rounded-[3rem] overflow-hidden bg-[#0a0a0c] shadow-2xl">
                    <div className="absolute inset-x-0 top-0 h-6 bg-white/5 flex items-center justify-center">
                        <div className="w-12 h-1 bg-white/20 rounded-full" />
                    </div>

                    <div className="p-8 h-full overflow-y-auto">
                        <div className="flex flex-col items-center text-center mt-8">
                            <div className="w-24 h-24 bg-white/10 rounded-full mb-4 border-4 border-white/5 shadow-xl overflow-hidden">
                                {profile?.avatar_url && <img src={profile.avatar_url} alt="" className="w-full h-full object-cover" />}
                            </div>
                            <h2 className="text-2xl font-bold">{profile?.display_name || 'Your Name'}</h2>
                            <p className="text-white/60 text-sm mt-2 max-w-xs">{profile?.bio || 'Add a bio to your profile'}</p>
                        </div>

                        <div className="mt-10 space-y-4">
                            {links.map(link => (
                                <div
                                    key={link.id}
                                    className="w-full py-4 px-6 rounded-2xl bg-white/5 border border-white/10 text-center font-medium"
                                >
                                    {link.title}
                                </div>
                            ))}
                            {links.length === 0 && (
                                <div className="w-full py-12 border-2 border-dashed border-white/5 rounded-2xl flex items-center justify-center text-white/20 text-sm">
                                    Links will appear here
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    )
}
