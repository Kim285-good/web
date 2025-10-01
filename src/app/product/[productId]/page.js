export const genaratmetadata = async ({ params }) => {
    const productId = (await params).productId 
 
    const title = await new Promise((resolve) => {
        setTimeout(() => {
            resolve(`${productId}`);
        }, 100);
    });
    return {
        title: title ? `Product ${title}` : "Product -${title}",
    };
};


const ProductDetailPage = ({ params }) => {
    const productId = params.productId;
    return (<h1>Detail about Product {productId}</h1>);
}
export default ProductDetailPage;