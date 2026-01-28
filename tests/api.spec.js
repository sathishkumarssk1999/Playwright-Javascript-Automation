const { test, expect } = require('@playwright/test')

const { name } = require('../../TestData/LoginTestData.json')

const url = "https://cognee-backend.local/api/v1/tenant/create"

test (" Tenant Creation API ", async ({ request }) => {

    const headers ={
        "Content-Type": "application/json",
    }

    const userrequest = {
            "email": "abcdec@gmail.com",
            "tenant_name": "abcd4234ef"
    }

    const response = await request.post(url, {
        headers: headers,
        data: userrequest
    });

    const responseBody = await response.json();
    console.log(responseBody)


});