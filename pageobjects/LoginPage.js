const { BASE_URL } = require('../utils/env.config');

class LoginPage {

    constructor(page) {
        this.page = page;
        this.emailInput = page.getByPlaceholder('you@email.com');
        this.passwordInput = page.getByLabel('password');
        this.loginButton = page.getByRole('button', { name: 'Sign In' });
        this.errorMessage = page.getByText('Invalid email or password');
    }

    async goto() {
        await this.page.goto(`${BASE_URL}/login`, { waitUntil: 'networkidle' });
    }

    async fillCredentials(email, password) {
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
    }

    async login(email, password) {
        await this.goto();
        await this.fillCredentials(email, password);
        await this.loginButton.click();
        await this.page.waitForLoadState('networkidle');
    }

    async attemptLogin(email, password) {
        await this.goto();
        await this.fillCredentials(email, password);
        await this.loginButton.click();
    }

    async submitEmptyForm() {
        await this.goto();
        await this.loginButton.click();
    }
}

module.exports = { LoginPage };
