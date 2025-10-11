'use client';

import Link from "next/link";
import React from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Car,
  MenuIcon,
  ParkingSquare,
  User,
  Settings,
  Bookmark,
} from "lucide-react";
import {
  SignedIn,
  SignedOut,
  SignInButton,
  UserButton,
} from "@clerk/nextjs";

function Banners() {
  return (
    <div className="w-full mx-auto bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 text-white shadow-xl">
      {/* Decorative wave pattern */}
      <div className="absolute h-20 w-full opacity-20">
        <svg
          viewBox="0 0 500 150"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          <path
            d="M0.00,92.27 C216.83,192.92 304.30,8.39 500.00,109.03 L500.00,0.00 L0.00,0.00 Z"
            className="stroke-0 fill-current"
          />
        </svg>
      </div>

      <div className="container mx-auto px-4 py-6 relative z-10">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-3 group">
            <ParkingSquare className="h-12 w-12 text-yellow-400 group-hover:rotate-12 transition-transform" />
            <h1 className="text-3xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-orange-400">
              FindMyParking
              <span className="text-yellow-400 text-4xl ml-1">.</span>
            </h1>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden sm:flex items-center space-x-8">
            <Link
              href="/mybookings"
              className="flex items-center space-x-2 hover:text-yellow-400 transition-colors"
            >
              <Bookmark className="h-5 w-5" />
              <span className="font-medium">My Bookings</span>
            </Link>
            <Link
              href="/dashboard"
              className="flex items-center space-x-2 hover:text-yellow-400 transition-colors"
            >
              <Settings className="h-5 w-5" />
              <span className="font-medium">Dashboard</span>
            </Link>

            <div className="h-6 w-px bg-white/20 mx-4" />

            <SignedOut>
              <SignInButton mode="modal" asChild>
                <button className="bg-white/10 hover:bg-white/20 px-6 py-2 rounded-full flex items-center space-x-2 transition-all">
                  <User className="h-5 w-5" />
                  <span>Sign In</span>
                </button>
              </SignInButton>
            </SignedOut>

            <SignedIn>
              <div className="flex items-center space-x-4">
                <UserButton
                  afterSignOutUrl="/"
                  appearance={{
                    elements: {
                      userButtonAvatarBox: "h-10 w-10",
                    },
                  }}
                />
              </div>
            </SignedIn>
          </div>

          {/* Mobile Navigation */}
          <div className="sm:hidden">
            <DropdownMenu>
              <DropdownMenuTrigger className="p-2 hover:bg-white/10 rounded-full transition-colors">
                <MenuIcon className="h-8 w-8" />
              </DropdownMenuTrigger>

              <DropdownMenuContent className="mr-4 mt-2 bg-white/95 backdrop-blur-sm border-none shadow-xl rounded-xl">
                <DropdownMenuItem className="py-3 px-6 focus:bg-indigo-50">
                  <Link
                    href="/mybookings"
                    className="flex items-center space-x-3"
                  >
                    <Bookmark className="h-5 w-5 text-blue-600" />
                    <span>My Bookings</span>
                  </Link>
                </DropdownMenuItem>

                <DropdownMenuItem className="py-3 px-6 focus:bg-indigo-50">
                  <Link
                    href="/dashboard"
                    className="flex items-center space-x-3"
                  >
                    <Settings className="h-5 w-5 text-purple-600" />
                    <span>Dashboard</span>
                  </Link>
                </DropdownMenuItem>

                <div className="border-t my-2" />

                <SignedOut>
                  <DropdownMenuItem asChild>
                    <SignInButton mode="modal" asChild>
                      <button className="w-full py-3 px-6 flex items-center space-x-3 focus:bg-indigo-50">
                        <User className="h-5 w-5 text-gray-600" />
                        <span>Sign In</span>
                      </button>
                    </SignInButton>
                  </DropdownMenuItem>
                </SignedOut>

                <SignedIn>
                  <DropdownMenuItem className="py-3 px-6 focus:bg-indigo-50">
                    <UserButton afterSignOutUrl="/" />
                  </DropdownMenuItem>
                </SignedIn>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>

      {/* Bottom wave divider */}
      <div className="w-full text-white">
        <svg viewBox="0 0 1440 120" className="w-full">
          <path
            fill="currentColor"
            fillOpacity="1"
            d="M0,64L80,58.7C160,53,320,43,480,48C640,53,800,75,960,74.7C1120,75,1280,53,1360,42.7L1440,32L1440,320L1360,320C1280,320,1120,320,960,320C800,320,640,320,480,320C320,320,160,320,80,320L0,320Z"
          />
        </svg>
      </div>
    </div>
  );
}

export default Banners;
