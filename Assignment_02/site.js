// ====================== Part A ======================
function fetchUserData(id) {
    return new Promise((resolve, reject) => {
        if (id > 0) {
            resolve("userId: " + id + "   name: John");
        } else {
            reject("Invalid UserId!!!");
        }
    });
}

// Test Part A
fetchUserData(1)
  .then(result => console.log(result))
  .catch(error => console.log(error));

fetchUserData(-5)
  .then(result => console.log(result))
  .catch(error => console.log(error));


// ====================== Part B ======================
async function displayUserBasic(id) {
    try {
        const data = await fetchUserData(id);
        console.log(data);
    } catch (error) {
        console.log(error);
    }
}

// Test Part B
displayUserBasic(1);
displayUserBasic(0);


// ====================== Part C ======================
function fetchPosts(userId) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (userId > 0) {
                userId = userId + 100;
                resolve(
                    "Post Id: " + userId + "  content: Hello World\n" +
                    "Post Id: " + (userId + 1) + "  content: JS async is awesome"
                );
            } else {
                reject("Invalid User Id");
            }
        }, 2000);
    });
}

async function displayUserWithPosts(id) {
    try {
        const userData = await fetchUserData(id);
        const posts = await fetchPosts(id);
        console.log(userData + "\n" + posts);
    } catch (error) {
        console.log(error);
    }
}

// Test Part C
displayUserWithPosts(1);


// ====================== Part D ======================
function fetchComments(userId) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (userId > 0) {
                resolve("10 Comments");
            } else {
                reject("Invalid User ID");
            }
        }, Math.floor(Math.random() * 3000)); // 0–3 sec delay
    });
}

function fetchLikes(userId) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (userId > 0) {
                resolve("25 Likes");
            } else {
                reject("Invalid User ID");
            }
        }, Math.floor(Math.random() * 3000));
    });
}

function fetchShares(userId) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (userId > 0) {
                resolve("5 Shares");
            } else {
                reject("Invalid User ID");
            }
        }, Math.floor(Math.random() * 3000));
    });
}

async function displayUserFull(id) {
    try {
        const result = await Promise.all([
            fetchUserData(id),
            fetchPosts(id),
            fetchComments(id),
            fetchLikes(id),
            fetchShares(id)
        ]);
        console.log("Final Combined Result:");
        console.log(result);
    } catch (error) {
        console.log(error);
    }
}

// Test Part D
displayUserFull(1);
