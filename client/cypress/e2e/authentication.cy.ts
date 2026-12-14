
describe("Portfolio Application - Authentication", () => {

  beforeEach(() => {
    cy.visit("/");
  });

  const login = (email: string, password: string) => {
    cy.get("input[type='email']").type(email);

    cy.get("input[type='password']")
      .type(password, { log: false });

    cy.get("button[type='submit']").click();
  };

  it("should allow admin to sign in", () => {

    cy.env(["adminEmail", "adminPassword"])
      .then(({ adminEmail, adminPassword }) => {

        expect(adminEmail).to.be.a("string").and.not.be.empty;
        expect(adminPassword).to.be.a("string").and.not.be.empty;

        login(adminEmail, adminPassword);
      });
  });

  it("should allow guest to sign in", () => {

    cy.env(["guestEmail", "guestPassword"])
      .then(({ guestEmail, guestPassword }) => {

        expect(guestEmail).to.be.a("string").and.not.be.empty;
        expect(guestPassword).to.be.a("string").and.not.be.empty;

        login(guestEmail, guestPassword);
      });
  });

});
