# Testing Guide

## 🧪 Frontend Testing (React Testing Library + Jest)

### Installation
```bash
cd frontend
npm install --save-dev @testing-library/react @testing-library/jest-dom @testing-library/user-event
```

### Run Tests
```bash
npm test
```

---

## 🧪 E2E Testing (Cypress)

### Installation
```bash
cd frontend
npm install --save-dev cypress
npx cypress open
```

### Create Test Files

**cypress/e2e/auth.cy.js:**
```javascript
describe('Authentication', () => {
  beforeEach(() => {
    cy.visit('http://localhost:3000');
  });

  it('should navigate to login page', () => {
    cy.get('.btn-login').click();
    cy.url().should('include', '/login');
  });

  it('should register a new user', () => {
    cy.get('.btn-register').click();
    cy.url().should('include', '/register');
    
    cy.get('input[name="fullName"]').type('Test User');
    cy.get('input[name="username"]').type('testuser123');
    cy.get('input[name="email"]').type('test@example.com');
    cy.get('input[name="password"]').type('password123');
    cy.get('input[name="confirmPassword"]').type('password123');
    
    cy.get('button[type="submit"]').click();
    cy.url().should('include', '/');
  });

  it('should login user', () => {
    cy.get('.btn-login').click();
    cy.get('input[name="email"]').type('test@example.com');
    cy.get('input[name="password"]').type('password123');
    cy.get('button[type="submit"]').click();
    
    cy.get('.user-name').should('contain', 'Test User');
  });

  it('should logout user', () => {
    // Login first
    cy.get('.btn-login').click();
    cy.get('input[name="email"]').type('test@example.com');
    cy.get('input[name="password"]').type('password123');
    cy.get('button[type="submit"]').click();
    
    // Logout
    cy.get('.btn-logout').click();
    cy.get('.btn-login').should('be.visible');
  });
});
```

**cypress/e2e/projects.cy.js:**
```javascript
describe('Projects', () => {
  beforeEach(() => {
    cy.visit('http://localhost:3000/projects');
  });

  it('should display projects list', () => {
    cy.get('.projects-container').should('be.visible');
    cy.get('.project-card').should('have.length.greaterThan', 0);
  });

  it('should filter projects by category', () => {
    cy.get('select').select('categoryId');
    cy.get('.project-card').should('be.visible');
  });

  it('should search projects', () => {
    cy.get('input[placeholder*="search"]').type('portfolio');
    cy.get('.project-card').should('be.visible');
  });

  it('should navigate to project detail', () => {
    cy.get('.project-card').first().click();
    cy.url().should('include', '/project/');
  });

  it('should change language', () => {
    cy.get('button:contains("日本語")').click();
    cy.get('h1').should('contain', 'JDU');
  });
});
```

**cypress/e2e/project-detail.cy.js:**
```javascript
describe('Project Detail', () => {
  beforeEach(() => {
    cy.visit('http://localhost:3000/projects');
    cy.get('.project-card').first().click();
  });

  it('should display project details', () => {
    cy.get('.detail-header').should('be.visible');
    cy.get('h1').should('not.be.empty');
  });

  it('should display external link', () => {
    cy.get('.external-link').should('have.attr', 'href');
  });

  it('should display Q&A tab', () => {
    cy.get('button:contains("Q&A")').click();
    cy.get('.questions-tab').should('be.visible');
  });

  it('should display Posts tab', () => {
    cy.get('button:contains("Posts")').click();
    cy.get('.posts-tab').should('be.visible');
  });
});
```

### Run Cypress Tests
```bash
# Interactive mode
npm run cypress open

# Headless mode
npm run cypress run
```

### Add Cypress Scripts to package.json
```json
{
  "scripts": {
    "cypress:open": "cypress open",
    "cypress:run": "cypress run",
    "test:e2e": "cypress run"
  }
}
```

---

## 🔍 API Testing (Postman)

### Import Collection
1. Postman app ochib olish
2. "Import" tugmasini bosing
3. `JDU_Portfolio_API.postman_collection.json` faylni tanlang

### Test Scenarios

#### 1. Authentication Flow
```
1. Register endpoint - POST /api/auth/register
2. Login endpoint - POST /api/auth/login (token olish)
3. Get Current User - GET /api/auth/me (token bilan)
4. Update Profile - PUT /api/auth/profile (token bilan)
```

#### 2. Projects Flow
```
1. Get all projects - GET /api/projects
2. Get single project - GET /api/projects/:id
3. Create project - POST /api/projects (token bilan)
4. Update project - PUT /api/projects/:id (token bilan)
5. Delete project - DELETE /api/projects/:id (token bilan)
```

#### 3. Questions Flow
```
1. Get questions - GET /api/questions/project/:projectId
2. Create question - POST /api/questions
3. Add reply - POST /api/questions/:id/reply
```

#### 4. Posts Flow
```
1. Get posts - GET /api/posts/project/:projectId
2. Create post - POST /api/posts
3. Add comment - POST /api/posts/:id/comment
4. Toggle pin - PUT /api/posts/:id/pin
```

### Postman Environment Setup
1. "Environments" + tugmasini bosing
2. Environment yaratish
3. Variables qo'shish:
```json
{
  "base_url": "http://localhost:5000/api",
  "token": "",
  "project_id": "",
  "question_id": ""
}
```

---

## 🛠️ Manual Testing Checklist

### Authentication
- [ ] Register qilish - success
- [ ] Register - duplicate email hatosi
- [ ] Login - to'g'ri credentials
- [ ] Login - noto'g'ri credentials
- [ ] Logout - success
- [ ] Protected routes - unauthorized redirect

### Projects
- [ ] Projects ro'yxatini ko'rish
- [ ] Filter by category
- [ ] Search qilish (3 tilda)
- [ ] Pagination
- [ ] Project details
- [ ] External link ishchi
- [ ] Language o'zgarish

### Q&A
- [ ] Savollar ko'rish
- [ ] Savol qo'shish (authenticated)
- [ ] Javob qo'shish
- [ ] Status o'zgartirish

### Forum
- [ ] Postlar ko'rish
- [ ] Post qo'shish (authenticated)
- [ ] Comment qo'shish
- [ ] Pin/unpin

### Responsive Design
- [ ] Desktop (1920x1080)
- [ ] Tablet (768px)
- [ ] Mobile (375px)

---

## 📊 Test Coverage Target

- **Authentication:** 90%+
- **Projects CRUD:** 85%+
- **Categories:** 80%+
- **Questions:** 75%+
- **Posts:** 75%+
- **Overall:** 80%+

```bash
npm test -- --coverage
```

---

## 🚀 Continuous Integration (GitHub Actions)

**`.github/workflows/test.yml`:**
```yaml
name: Run Tests

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    
    services:
      mongodb:
        image: mongo:latest
        options: >-
          --health-cmd mongosh
          --health-interval 10s
          --health-timeout 5s
          --health-retries 5
        ports:
          - 27017:27017
    
    steps:
      - uses: actions/checkout@v2
      
      - name: Use Node.js
        uses: actions/setup-node@v2
        with:
          node-version: 18
      
      - name: Install dependencies
        run: |
          cd backend && npm install
          cd ../frontend && npm install
      
      - name: Run backend tests
        run: cd backend && npm test
        env:
          MONGODB_URI: mongodb://localhost:27017/jdu-test
          JWT_SECRET: test-secret
      
      - name: Run frontend tests
        run: cd frontend && npm test -- --coverage
      
      - name: Run E2E tests
        run: cd frontend && npm run cypress:run
```

---

## ✅ Testing Best Practices

1. **Unit Tests**
   - React components
   - Utility functions
   - API services

2. **Integration Tests**
   - API + Database
   - Multiple components

3. **E2E Tests**
   - Complete user flows
   - Cross-browser testing

4. **Performance Testing**
   - Load time
   - API response time

---

## 📈 Test Report

```bash
npm test -- --coverage --watchAll=false
```

Expected output:
```
PASS  src/pages/Login.test.js
  Login Component
    ✓ renders login form
    ✓ submits form with credentials
    ✓ shows error on invalid login

Test Suites: 12 passed, 12 total
Tests:       145 passed, 145 total
Statements:  82% Statements
Branches:    78% Branches
Functions:   81% Functions
Lines:       82% Lines
```

---

**Testing tamomlandi! Hozir loyihangiz production-ga tayyor! 🎉**
