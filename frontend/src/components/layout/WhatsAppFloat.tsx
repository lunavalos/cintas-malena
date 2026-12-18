'use client'

import React from 'react'
import { COMPANY } from '@/data/company'

export function WhatsAppFloat() {
  return (
    <a
      href={COMPANY.whatsapp.getUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Cotizar por WhatsApp con Cintas Malena"
      className="group fixed right-5 bottom-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#EA1F22] py-3 pr-4 pl-4 text-white shadow-[0_12px_32px_rgba(234,31,34,0.38)] transition-all duration-300 hover:scale-105 hover:bg-[#B8211F]"
    >
      {/* Authentic WhatsApp icon */}
      <svg
        viewBox="0 0 32 32"
        fill="currentColor"
        aria-hidden="true"
        className="h-5 w-5 shrink-0"
      >
        <path d="M16.004 3.2c-7.058 0-12.8 5.742-12.8 12.8 0 2.257.59 4.46 1.71 6.4L3.2 28.8l6.58-1.69a12.74 12.74 0 0 0 6.224 1.622h.005c7.057 0 12.796-5.743 12.796-12.8 0-3.42-1.332-6.634-3.75-9.051A12.716 12.716 0 0 0 16.004 3.2zm0 23.368h-.004a10.6 10.6 0 0 1-5.408-1.48l-.388-.23-3.904 1.003 1.042-3.806-.253-.402a10.563 10.563 0 0 1-1.622-5.653c0-5.856 4.765-10.62 10.625-10.62 2.838 0 5.505 1.106 7.51 3.112a10.556 10.556 0 0 1 3.106 7.512c0 5.858-4.764 10.564-10.62 10.564zm5.825-7.954c-.32-.16-1.89-.932-2.182-1.038-.293-.107-.506-.16-.719.16-.213.32-.825 1.038-1.011 1.252-.187.213-.373.24-.692.08-.32-.16-1.348-.497-2.568-1.585-.95-.847-1.59-1.893-1.777-2.212-.186-.32-.02-.493.14-.652.144-.143.32-.373.48-.56.16-.186.212-.32.319-.532.106-.213.053-.4-.027-.56-.08-.16-.719-1.732-.985-2.371-.26-.624-.524-.54-.719-.55-.186-.01-.4-.012-.612-.012a1.18 1.18 0 0 0-.852.4c-.293.32-1.118 1.092-1.118 2.664s1.145 3.09 1.305 3.304c.16.213 2.252 3.438 5.456 4.82.762.33 1.357.526 1.82.674.765.243 1.462.208 2.012.126.614-.092 1.89-.772 2.156-1.518.266-.746.266-1.385.186-1.518-.08-.134-.293-.213-.612-.373z" />
      </svg>
      <span className="hidden text-xs font-bold tracking-[0.14em] uppercase sm:inline">
        Cotizar por WhatsApp
      </span>
    </a>
  )
}
