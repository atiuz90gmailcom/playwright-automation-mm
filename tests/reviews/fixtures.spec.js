import { test, firefox, expect } from "@playwright/test";

test("Context Fixture Example @fixture", async ({ context }) => {

    let page1 = await context.newPage();
    let page2 = await context.newPage();
    let page3 = await context.newPage();
    let page4 = await context.newPage();
   

    await page1.bringToFront();
    await page1.goto("https://www.linkedin.com/")
    await page1.waitForTimeout(3000);

    await page2.bringToFront();
    await page2.goto("https://www.facebook.com/")
    await page2.waitForTimeout(3000);

    await page3.bringToFront();
    await page3.goto("https://www.youtube.com/")
    await page3.waitForTimeout(3000);

    await page4.bringToFront();
    await page4.goto("https://www.github.com/")
    await page4.waitForTimeout(3000);


});


test("Browser Fixture Example @fixture", async ({ browser }) => {

    let context1 = await browser.newContext();
    let page1 = await context1.newPage();
    let page2 = await context1.newPage();
    

    let context2 = await browser.newContext();
    let page3 = await context2.newPage();
    let page4 = await context2.newPage();

    await page2.waitForTimeout(3000);


    await page1.bringToFront();
    await page1.goto("https://www.linkedin.com/")
    await page1.waitForTimeout(3000);

    await page2.bringToFront();
    await page2.goto("https://www.facebook.com/")
    await page2.waitForTimeout(3000);


    await page3.bringToFront();
    await page3.goto("https://www.youtube.com/")
    await page3.waitForTimeout(3000);

    await page4.bringToFront();
    await page4.goto("https://www.github.com/")
    await page4.waitForTimeout(3000);
   


});


test("Custom Context and Browser Configuration", async () => {

    let browser = await firefox.launch();

    let context = await browser.newContext();

    let page = await context.newPage();

    await page.goto("https://www.linkedin.com/");
    await page.waitForTimeout(3000);

    await browser.close();


});





test('GET request to /exampleEndPoint with validations using request fixture', async ({ request }) => {

    let baseURL = 'http://example.com';

  // Step 2: Send GET request to /exampleEndPoint using request fixture which respects baseURL from configuration if set
  const response = await request.get(`${baseURL}/exampleEndPoint`);

  // Step 3: Verify status code is 200
  expect(response.status()).toBe(200);

  // Step 4: Verify content type is application/json
  expect(response.headers()['content-type']).toContain('application/json');

  // Parse the JSON body
  const responseBody = await response.json();

  // Step 4: Verify the total JSON object count is 1 (assuming root is an object)
  expect(Object.keys(responseBody).length).toBe(1);

  // Step 5: Verify firstName is Josh and lastName is Jeremy
  expect(responseBody.firstName).toBe('Josh');
  expect(responseBody.lastName).toBe('Jeremy');
});


/*
 Create a test that sends post request to /api/post  end point.   that creates the following json object

      {
        "firstName": "John",
        "lastName": "Doe",
        "email": "johndoe@example.com",
        "age": 30
    }
*/

test('POST request to /api/post creates JSON object', async ({ request }) => {
    const postData = {
      firstName: "John",
      lastName: "Doe",
      email: "johndoe@example.com",
      age: 30
    };
  
    const response = await request.post('http://example.com/api/post', {data: postData});
  
    expect(response.status()).toBe(201); // Usually POST creation returns 201 Created
  
    const responseBody = await response.json();
    expect(responseBody.firstName).toBe(postData.firstName);
    expect(responseBody.lastName).toBe(postData.lastName);
    expect(responseBody.email).toBe(postData.email);
    expect(responseBody.age).toBe(postData.age);

  });

  // create delete request.
  test('DELETE request to /api/post deletes JSON object', async ({ request }) => {
    const postData = {
      firstName: "John",
      lastName: "Doe",
      email: "johndoe@example.com",
      age: 30
    };
  
    const response = await request.post('http://example.com/api/post', {data: postData});
    const postId = response.body().id;
  
    const deleteResponse = await request.delete(`http://example.com/api/post/${postId}`);
  
    expect(deleteResponse.status()).toBe(200);
  });

  // create put request.
test('PUT request to /api/post updates JSON object', async ({ request }) => {
  // First create a post to update
  const postData = {
    firstName: "John",
    lastName: "Doe",
    email: "johndoe@example.com",
    age: 30
  };

  const createResponse = await request.post('http://example.com/api/post', {data: postData});
  const postId = createResponse.body().id;

  // Updated data
  const updatedData = {
    firstName: "Jane",
    lastName: "Smith",
    email: "janesmith@example.com",
    age: 25
  };

  const putResponse = await request.put(`http://example.com/api/post/${postId}`, {data: updatedData});

  expect(putResponse.status()).toBe(200);

  const responseBody = await putResponse.json();
  expect(responseBody.firstName).toBe(updatedData.firstName);
  expect(responseBody.lastName).toBe(updatedData.lastName);
  expect(responseBody.email).toBe(updatedData.email);
  expect(responseBody.age).toBe(updatedData.age);
});


test("", async ({ page, request }) => {

    /*
    Send a post quest to the endpoint /api/login with a JSON object like this:
    {
        "username": "john.doe",
        "password": "password123"
    }
        Verify the response status code is 200 and the response body contains a JSON object with the following properties:
        - "token": a JWT token
        - "username": "john.doe"
        - "email": "john.doe@example.com"
    
        Verify the data is on the UI
    */
    let baseURL = 'http://example.com';

    let loginData = {
      username: "john.doe",
      password: "password123"
    };

    let response = await request.post(`${baseURL}/api/login`, {data: loginData});

    expect(response.status()).toBe(200);

    let responseBody = await response.json();

    expect(responseBody.token).toBeDefined();
    expect(responseBody.username).toBe('john.doe');
    expect(responseBody.email).toBe('john.doe@example.com');

    // Verify data on the UI
    await page.goto("https://practice.cydeo.com/login");
    
    let usernameElement = await page.locator('[data-testid="username"]');
    expect(await usernameElement.innerText()).toBe('john.doe');

});

