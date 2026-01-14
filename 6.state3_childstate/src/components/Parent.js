import Child from "./Child";

function Parent() {
    const handleMessage = (data) => {
        console.log("자식에게 받은 값: ", data);
    };

    return (
        <div>
            <h2>부모</h2>
            <Child sendMessageToParent={handleMessage} />
        </div>
    );
}

export default Parent;
