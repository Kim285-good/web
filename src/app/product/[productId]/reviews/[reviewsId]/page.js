const ReviewPage = async ({ params }) => {
    const productId = params.productId?params.productId:"empty";
    const reviewsId = params.reviewsId?params.reviewsId:"empty";
    return (<h1>Detail about Review {reviewsId} of Product {productId}</h1>);
}
export default ReviewPage;
