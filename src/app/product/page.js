"use client"

import Link from "next/link";
import {useRouter} from "next/navigation";

const ProductList = ({productId = 100}) => {
    const products = [1,2,3]
    const router = useRouter();
    
    const handleClick = (id) => {
        // router.push(`/product/${id}`)
        console.log('id', id)
        router.push(`/}`)
    }

    return (
        <view>
            <Link href = '/'>
            home</Link>
            <br/>
            <button onClick={() => handleClick(productId)}>Go to product {productId}</button>
            {
                products.map((id, index) => {
                    return (
                        <h2 key={id}>
                            <Link href={`/product/${id}`}>
                            Product {id} - index {index}</Link>
                        </h2>
                    )
                })
            }

        </view>
    );
}
export default ProductList;