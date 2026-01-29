"use client";

import { useRouter } from "next/navigation";
import PostForm from "../../../components/PostForm";

export default function NewPost() {
    const router = useRouter();

    return (
        <div className="space-y-12">
            <header>
                <h1 className="text-4xl font-bold tracking-tighter uppercase">Yangi maqola</h1>
                <p className="text-foreground/40 mt-2 font-medium">Yangi maqola qo&apos;shish va chop etish</p>
            </header>

            <PostForm onSuccess={() => {
                router.refresh();
                router.push("/admin/posts");
            }} />
        </div>
    );
}
