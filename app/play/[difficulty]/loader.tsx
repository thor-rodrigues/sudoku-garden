"use client";

import dynamic from "next/dynamic";

// Puzzles are random, so rendering on the server would never match the browser.
export default dynamic(() => import("./game-screen"), { ssr: false });
