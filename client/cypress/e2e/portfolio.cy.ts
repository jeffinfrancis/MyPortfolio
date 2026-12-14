
describe("Portfolio Application - Sign In", () => {

  beforeEach(() => {
    cy.visit("/");
  });

  it("should display the sign-in page", () => {
    cy.get("input[type='email']").should("be.visible");

    cy.get("input[type='password']").should("be.visible");

    cy.get("button[type='submit']").should("be.visible");
  });

  it("should validate empty form submission", () => {
    cy.get("button[type='submit']").click();

    cy.get("input[type='email']")
      .then(($input) => {
        expect(($input[0] as HTMLInputElement).validity.valid)
          .to.equal(false);
      });
  });

});
