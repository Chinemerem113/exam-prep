"use client";

import { useState } from 'react'
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navigation = [
    { name: "Dashboard", href: "./dashboard", 
        //icon would wait for now
        // icon: "££"
    },

    { name: "Students", href: "./students",},
    { name: "Courses", href: "./subjects"},
    { name: "Questions", href: "./questions"},
    { name: "Examinations", href: "./examinations"},
    { name: "Results", href: "./results"},
    { name: "Settings", href: "./settings"},

]

const AdminLayout = ({
    children
}: {
    children: React.ReactNode;
}) => {

    const pathname = usePathname();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const currentPage = navigation.find((item) => item.href === pathname)?.name || "Admin";

    const SidebarContent = () => (
        <>
        <div className='flex h-20 items-center gap-3 border-b border-grey-100 px-6'>
            <div className='flex h-10 w-10 items-center justify-center rounded-xl bg-green-700 text-xl font-bold text-white'>I</div>
            <div>
                <h1 className='text-base font-bold text-grey-900'>IMSU Exam Prep</h1>
                <p className='text-xs text-gray-500'>Admin Portal</p>
            </div>
        </div>

        <div className='px-4 pt-8'>
            <p className='mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-grey-400'>Main Menu</p>

            <nav className='space-y-1'>
                {navigation.map((item) => {
                    const active = pathname === item.href;

                    return(
                        <Link key={item.href} href={item.href} onClick={() => setMobileMenuOpen(false)} className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                            active ? "bg-green-50 text-green-700" : "text-gray-600 hover:bg-gray-50 hover:text-green-700"}`}>
                 {/*  Until icon is gotten               
                           <span className='w-5 text-center text-lg'> {item.icon} </span>*/}
                           {item.name} {active && (
                            <span className='ml-auto h-2 w-2 rounded-full bg-green-600' />
                           )}
                         </Link>
                    );
                })}
            </nav>
        </div>

        <div className='mt-auto border-t border-gray-100 p-5'>
            <p className='text-xs text-gray-400'>IMSU Exam Prep</p>
            <p className='mt-1 text-xs text-gray-500'>Administration Panel</p>
        </div>
        </>
    );


    // Keep the Admin login page separate from the dashboard layout
    if (pathname === "./login") {
        return <>{children}</>;
    }

    return (
        <div className='min-h-screen bg-gray-50 text-gray-900'>

            {/**Desktop Sidebar */}
            <aside className='fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-gray-100 bg-white md:flex'>
                <SidebarContent />
            </aside>

            {/** Mobile Sidebar */}
            {mobileMenuOpen && (
                 <div className='fixed inset-0 z-50 md:hidden'>
                     <button aria-label='Close navigation menu' className='aabsolute inset-0 bg-black/40' onClick={() => setMobileMenuOpen(false)}>
                         <aside className='absolute left-0 top-0 flex h-full w-72 flex-col bg-white shadow-xl overflow-y-auto bg-auto'>
                             <div className='flex justify-end px-4 pt-3'>
                                 <button onClick={() => setMobileMenuOpen(false)} className='rounded-lg px-3 py-2 text-gray-500 hover:bg-gray-100' aria-label='Close menu'>
                                     X
                                 </button>
                              </div>
                         </aside>
                    </button>
                 </div>
            )}

            {/** Main Area */}
            <div className='min-h-screen md:ml-64'>
                {/** Top Header */}
                <header className='sticky top-0 z-20 flex h-20 items-center justify-between border-b border-gray-100 bg-white px-4 sm:px-8'>
                    <div className='flex items-center gap-3'>
                        <button onClick={() => setMobileMenuOpen(true)} className='rounded-lg border border-gray-200 px-3 py-2 text-gray-700 md:hidden' aria-label='Open navigation'>
                            Hamburger ===
                        </button>
                        <div>
                            <h2 className='text-lg font-bold text-gray-900'> {currentPage} </h2>
                            <p className='hidden text-xs text-gray-500'>IMSU Exam Prep</p>
                        </div>
                    </div>

                    <div className='flex items-center gap-3'>
                        <div className='hidden text-right'>
                            <p className='text-sm font-semibold text-grey-800'>Administrator</p>
                            <p className='text-xs text-gray-500'>Admin Account</p>
                        </div>

                        <div className='flex h-10 w-10 items-center justify-center rounded-full bg-green-100 font-bold text-green-700'>A</div>
                    </div>
                </header>

                {/**Page Content */}
                <main className='p-4 sm:p-6 lg:p-8'>{children}</main>
            </div>
        </div>
    )
     
  return (
    <div>
      
    </div>
  )
}

export default AdminLayout
