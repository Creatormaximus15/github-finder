export async function getUser(username) {

    const response = await fetch(`https://api.github.com/users/${username}`);

    if(!response.ok){
        throw new Error("User not found");
    }

    const data = await response.json();

    return data;
}



export async function getRepos(username){

    const response = await fetch(`https://api.github.com/users/${username}/repos`);

    if(!response.ok){
        throw new Error("Repositories not found");
    }

    const repos = await response.json();

    return repos
        .sort((a,b)=> new Date(b.updated_at) - new Date(a.updated_at))
        .slice(0,10);
}