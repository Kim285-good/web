export default async function Doc({ params }) {
    const { slug = [] } = await params;
    const items = [];
    for (let i = 0; i < slug.length; i++) {
        items.push(<li key={i}>{slug[i]}</li>);
    }
    return (
        <div>
            <h1>Viewing docs for feature {slug[0]} and {slug[1]}</h1>
            <ul>
                {items}
            </ul>
        </div>
    );
}
