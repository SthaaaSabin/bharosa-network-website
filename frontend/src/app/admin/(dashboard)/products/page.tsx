import { JsonDB } from "@/lib/json-db";
import Link from "next/link";
import styles from "../expertise/expertise.module.css";
import { revalidatePath } from "next/cache";

interface Product {
    id: string;
    name: string;
    description: string;
    category: string;
    order: number;
}

async function deleteProduct(formData: FormData) {
    "use server";
    const id = formData.get("id") as string;

    await JsonDB.update<Product[]>("products_data", [], (products) =>
        products.filter(p => p.id !== id)
    );

    revalidatePath("/admin/products");
    revalidatePath("/products");
    revalidatePath("/");
}

export default async function ProductsAdminPage() {
    const products = await JsonDB.read<Product[]>("products_data", []);

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <h1 className={styles.title}>Manage Products</h1>
                <Link href="/admin/products/new" className={styles.addBtn}>+ Add Product</Link>
            </header>

            <div className={styles.list}>
                {products.map((product) => (
                    <div key={product.id} className={styles.card}>
                        <div className={styles.info}>
                            <h3>{product.name}</h3>
                            <p><strong>{product.category}</strong> - {product.description.substring(0, 100)}...</p>
                        </div>
                        <div className={styles.actions}>
                            <Link href={`/admin/products/new?id=${product.id}`} className={styles.editBtn}>Edit</Link>
                            <form action={deleteProduct}>
                                <input type="hidden" name="id" value={product.id} />
                                <button type="submit" className={styles.deleteBtn}>Delete</button>
                            </form>
                        </div>
                    </div>
                ))}
            </div>
            {products.length === 0 && <p>No products found. Launch your first one!</p>}
        </div>
    );
}
