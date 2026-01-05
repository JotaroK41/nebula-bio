import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import { ExternalLink } from 'lucide-react'

export default async function PublicProfile({ params }: { params: { username: string } }) {
    const supabase = await createClient()
    const { username } = params

    const { data: profile } = await supabase
        .from('profiles')
        .select('*')
        .eq('username', username)
        .single()

    if (!profile) {
        notFound()
    }

    const { data: links } = await supabase
        .from('links')
        .select('*')
        .eq('profile_id', profile.id)
        .order('order_index')

    return (
        <div className="min-h-screen bg-[#0a0a0c] text-white flex flex-col items-center px-4 py-20 relative overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute inset-0 pointer-events-none">
                <div
                    className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] blur-[120px] rounded-full opacity-20"
                    style={{ backgroundColor: profile.theme_color || '#6366f1' }}
                />
                <div
                    className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] blur-[120px] rounded-full opacity-20"
                    style={{ backgroundColor: '#a855f7' }}
                />
            </div>

            <div className="max-w-xl w-full flex flex-col items-center relative z-10">
                <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white/10 shadow-2xl mb-6 bg-white/5">
                    {profile.avatar_url ? (
                        <img src={profile.avatar_url} alt={profile.display_name} className="w-full h-full object-cover" />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center text-white/10">
                            <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" /></svg>
                        </div>
                    )}
                </div>

                <h1 className="text-3xl font-bold mb-2">{profile.display_name}</h1>
                <p className="text-white/60 text-center mb-10 max-w-sm">{profile.bio}</p>

                <div className="w-full space-y-4">
                    {links?.map((link) => (
                        <a
                            key={link.id}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group block w-full p-5 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300 backdrop-blur-md relative overflow-hidden"
                        >
                            <div className="flex items-center justify-between relative z-10">
                                <span className="text-lg font-medium">{link.title}</span>
                                <ExternalLink size={18} className="text-white/20 group-hover:text-white/60 transition-colors" />
                            </div>
                            <div
                                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"
                            />
                        </a>
                    ))}
                </div>

                <div className="mt-20">
                    <a href="/" className="flex items-center gap-2 opacity-30 hover:opacity-100 transition-opacity">
                        <div className="w-6 h-6 bg-indigo-600 rounded flex items-center justify-center text-[10px] font-bold">E-Z</div>
                        <span className="text-xs uppercase tracking-widest font-bold">Created with E-Z.BIO</span>
                    </a>
                </div>
            </div>
        </div>
    )
}
