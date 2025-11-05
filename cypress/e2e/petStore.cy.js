describe("PET STORE API TEST", () => {
  it("Ajouter un nouveau pet", () => {
    cy.request({
      method: "POST",
      url: "https://petstore.swagger.io/v2/pet",
      body: {
        id: 11120,
        category: {
          id: 0,
          name: "categorie 1",
        },
        name: "fox",
        photoUrls: ["string","hos"],
        tags: [
          {
            id: 0,
            name: "foxy modified ",
          },
        ],
        status: "available",
      },
    }).then((response) => {
      cy.log(response);
        cy.log(JSON.stringify(response, null, 2));
      expect(response.status).to.be.equal(200);
      expect(response.body).to.include.keys("id")
    });
  });
});
