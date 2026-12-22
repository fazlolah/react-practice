import { Fragment } from "react";

function UserList({ users }) {
    return (
        <Fragment>
            {users?.map((user) => (
                <div key={user.id} className="border p-3 mb-2 rounded-sm hover:bg-amber-50 hover:text-black">
                    <h3 className="font-bold">{user.name}</h3>
                    <div className="flex gap-4">
                        <p>Age: {user.age}</p>
                        <p>City: {user.city}</p>
                    </div>
                </div>
            ))}
        </Fragment>
    );
}

export default UserList;