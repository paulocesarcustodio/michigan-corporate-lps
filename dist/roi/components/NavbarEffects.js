'use client';
import { useEffect } from 'react';
import { mountNavbar } from '../lib/navbar.js';
export default function NavbarEffects() {
    useEffect(() => mountNavbar(), []);
    return null;
}
