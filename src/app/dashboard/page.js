import Counter from "@/components/Counter";
export default async function Dashboard() {
        const res = await fetch("https://dummyjson.com/users");
        const data = await res.json();
       return (<><h1>dashbaord page</h1>
       <Counter/>
    <ul>{data.users.map(user=><li key={user.id}>{user.firstName}</li>)}</ul>
    </>)
}