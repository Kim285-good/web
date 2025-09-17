const ProductDetailPage = ({ params }) => {
    const productId = params.productId;
    return (<h1>Detail about Product {productId}</h1>);
}
export default ProductDetailPage;