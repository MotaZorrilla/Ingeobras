import { Link } from '@inertiajs/react';
import { LayoutGrid, Mail, Users } from 'lucide-react';
import { useEffect, useState } from 'react';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import AppLogo from './app-logo';
import { dashboard } from '@/routes';

export function AppSidebar() {
    const [counts, setCounts] = useState({ contacts: 0, users: 0 });

    useEffect(() => {
        const fetchCounts = async () => {
            try {
                const response = await fetch('/api/dashboard/counts');
                if (response.ok) {
                    const data = await response.json();
                    setCounts(data);
                }
            } catch (error) {
                console.error('Error fetching counts:', error);
            }
        };

        fetchCounts();
        const interval = setInterval(fetchCounts, 30000);

        return () => clearInterval(interval);
    }, []);

    const mainNavItems = [
        {
            title: 'Dashboard',
            href: dashboard().url,
            icon: LayoutGrid,
        },
        {
            title: 'Mensajes',
            href: '/dashboard/contacts',
            icon: Mail,
            badge: counts.contacts > 0 ? counts.contacts : undefined,
            badgeColor: 'bg-red-500',
        },
        {
            title: 'Usuarios',
            href: '/dashboard/users',
            icon: Users,
            badge: counts.users > 0 ? counts.users : undefined,
            badgeColor: 'bg-orange-500',
        },
    ];

    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={dashboard().url} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={mainNavItems} />
            </SidebarContent>

            <SidebarFooter>
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
