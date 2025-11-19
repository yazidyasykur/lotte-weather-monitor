'use client'

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar'
import Image from 'next/image'
import Link from 'next/link'
import { NavUser } from './nav-user'
import { useIsMobile } from '@/hooks/use-mobile'

export function AppSidebar() {
  const isMobile = useIsMobile()

  return (
    <Sidebar collapsible={isMobile ? 'icon' : 'none'} variant="inset">
      <SidebarHeader>
        <div className="flex items-center justify-center mx-auto w-full my-4 ">
          <Image
            src="/lci2.png"
            height="160"
            width="260"
            alt="Lotte Chemical Indonesia"
          />
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Area A</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton size="lg" asChild isActive={true}>
                  <Link href={'/'}>Weather Station</Link>
                </SidebarMenuButton>
              </SidebarMenuItem>

              <SidebarMenuItem>
                <SidebarMenuButton size="lg" asChild isActive={false}>
                  <Link href={'/'}>Sample Station</Link>
                </SidebarMenuButton>
              </SidebarMenuItem>

              <SidebarMenuItem>
                <SidebarMenuButton size="lg" asChild isActive={false}>
                  <Link href={'/'}>Sample Station</Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <NavUser />
      </SidebarFooter>
    </Sidebar>
  )
}
