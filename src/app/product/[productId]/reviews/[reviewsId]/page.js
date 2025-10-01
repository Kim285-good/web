import {parce} from "path";
import {notFound} from "next/navigation";

function getRandomInt(count) {
    return Math.floor(Math.random() * count);
}

const ReviewPage = async ({ params }) => {
    const random = getRandomInt(2);
    if(random === 1){
        throw new Error("Failed to fetch data");
    }
    const productId = params.productId?params.productId:"empty";
    const reviewsId = params.reviewsId?params.reviewsId:"empty";
    if(parseInt(reviewsId) > 1000){
        notFound();
    }

    return (<h1>Detail about Review {reviewsId} of Product {productId}</h1>);
}
export default ReviewPage;