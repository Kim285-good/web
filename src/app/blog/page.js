const blog = async () => {
    await new Promise((resolve) => setTimeout(resolve("delayed"), 3000));
    return (<div>blog page</div>)
}

export default blog;