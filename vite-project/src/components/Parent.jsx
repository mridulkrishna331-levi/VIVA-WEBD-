import UserContext from "./UserContext";
import Child from "./Child";

function Parent() {
    const username = "Mridul";

    return (
        <div>
            <h1>Context API Example</h1>

            <UserContext.Provider value={username}>
                <Child />
            </UserContext.Provider>
        </div>
    );
}

export default Parent;