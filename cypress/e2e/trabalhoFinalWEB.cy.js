///<reference types="cypress" />

// //Test Case1: Register User
// describe('Automation Exercise', () => {
//     it('Cadastrar um usuario', () => {
//         const timestamp = new Date().getTime();

//         cy.visit('https://www.automationexercise.com/');
//         cy.get('a[href="/login"]').click();
//         cy.get('[data-qa="signup-name"]').type('QA Auto Tester');
//         cy.get('[data-qa="signup-email"]').type(`qa-auto-test-${timestamp}@auto-test.com`);
//         cy.contains('button', 'Signup').click();

//     });
// });


//Test Case1: Register User
describe('Trabalho final WEB- Automation Exercise - Test Case 1', () => {

  it('Registrar novo usuário e deletar a conta', () => {
    const timestamp = new Date().getTime();

    // 2. Acessar o site
    cy.visit('https://automationexercise.com')

    // 3. Verifica que a home page está visível
    cy.url().should('include', 'automationexercise')
    cy.get('body').should('be.visible')
    cy.contains('Home').should('exist')

    // 4. Clica em "Signup / Login"
    cy.contains('Signup / Login').click()

    // 5. Verifica "New User Signup!" visível
    cy.contains('New User Signup!').should('be.visible')

    // 6. Preenche nome e e-mail
    const nome = `Bárbara TesteAutoWEB${timestamp}`
    const email = `barbara_${timestamp}@teste.com`

    cy.get('input[data-qa="signup-name"]').type(nome)
    cy.get('input[data-qa="signup-email"]').type(email)

    // 7. Clica em "Signup"
    cy.get('button[data-qa="signup-button"]').click()

    // 8. Verifica "Enter Account Information" visível
    cy.contains('Enter Account Information').should('be.visible')

    // 9. Preenche dados pessoais
    cy.get('#id_gender2').check()
    cy.get('#password').type('TesteAuto123.')
    cy.get('#days').select('10')
    cy.get('#months').select('May')
    cy.get('#years').select('1991')

    // 10. Seleciona newsletter
    cy.get('#newsletter').check()

    // 11. Seleciona ofertas especiais
    cy.get('#optin').check()

    // 12. Preenche endereço e dados adicionais
    cy.get('#first_name').type('Bárbara')
    cy.get('#last_name').type('TesteAutoWEB')
    cy.get('#company').type('TesteAutoWEB Company')
    cy.get('#address1').type('Rua TesteAutoWEB, 123')
    cy.get('#address2').type('Complemento Teste')
    cy.get('#country').select('Canada')
    cy.get('#state').type('Ontario')
    cy.get('#city').type('Toronto')
    cy.get('#zipcode').type('12345')
    cy.get('#mobile_number').type('5599999999999')

    // 13. Cria conta
    cy.get('button[data-qa="create-account"]').click()

    // 14. Verifica criação da conta
    cy.contains('Account Created!').should('be.visible')

    // 15. Continua
    cy.get('a[data-qa="continue-button"]').click()

    // 16. Verifica login
    cy.contains(`Logged in as ${nome}`).should('be.visible')

    // 17. Deleta conta
    cy.contains('Delete Account').click()

    // 18. Verifica se a conta foi deletada
    cy.contains('Account Deleted!').should('be.visible')
    cy.get('a[data-qa="continue-button"]').click()
  })
})

//Test Case2: Login User
describe('Trabalho final WEB- Automation Exercise - Test Case 2', () => {

  it('Fazer login e deletar conta com sucesso', () => {
    const timestamp = new Date().getTime();

    // 2. Acessar o site
    cy.visit('https://automationexercise.com')

    // 3. Verifica que a home page está visível
    cy.url().should('include', 'automationexercise')
    cy.get('body').should('be.visible')
    cy.contains('Home').should('exist')

    // 4. Clica em "Signup / Login"
    cy.contains('Signup / Login').click()

    // 5. Preenche os campos de cadastro e cria conta
    const nome = `Bárbara TesteAutoWEB${timestamp}`
    const email = `barbara_${timestamp}@teste.com`
    cy.get('input[data-qa="signup-name"]').type(nome)
    cy.get('input[data-qa="signup-email"]').type(email)
    cy.get('button[data-qa="signup-button"]').click()

    // 6. Preenche formulário de criação de conta
    cy.get('#id_gender2').check()
    cy.get('input[data-qa="password"]').type('senha123')
    cy.get('#days').select('10')
    cy.get('#months').select('May')
    cy.get('#years').select('1991')
    cy.get('input[data-qa="first_name"]').type('Bárbara')
    cy.get('input[data-qa="last_name"]').type('Qa TesteAutoWEB')
    cy.get('input[data-qa="address"]').type('Rua TesteAutoWEB, 123')
    cy.get('select[data-qa="country"]').select('Canada')
    cy.get('input[data-qa="state"]').type('Ontario')
    cy.get('input[data-qa="city"]').type('Toronto')
    cy.get('input[data-qa="zipcode"]').type('12345')
    cy.get('input[data-qa="mobile_number"]').type('11999999999')
    cy.get('button[data-qa="create-account"]').click()

    // 7. Verifica criação da conta
    cy.contains('Account Created!').should('be.visible')
    cy.get('a[data-qa="continue-button"]').click()

    // 8. Verifica se login está feito
    cy.contains(`Logged in as Bárbara`).should('be.visible')

    // 9. Logout
    cy.contains('Logout').click()

    // 10. Clica em 'Signup / Login'
    cy.contains("Signup / Login").click()

    // 11. Verifica que "Login to your account" está visível
    cy.contains('Login to your account').should('be.visible')

    // 12. Insere e-mail e senha corretos (usuário já existente)
    cy.get('input[data-qa="login-email"]').type(email)
    cy.get('input[data-qa="login-password"]').type('senha123')

    // 13. Clica em 'Login'
    cy.get('button[data-qa="login-button"]').click()

    // 14. Verifica que "Logged in as username" está visível
    cy.contains(`Logged in as ${nome}`).should('be.visible')

    // 15. Clica em 'Delete Account'
    cy.contains('Delete Account').click()

    // 16. Verifica que 'ACCOUNT DELETED!' está visível
    cy.contains('Account Deleted!').should('be.visible')
    cy.get('a[data-qa="continue-button"]').click()
  })
})


//Test Case3: Login User with incorrect email and password
describe('Trabalho final WEB- Automation Exercise - Test Case 3', () => {

  it('Exibir erro ao tentar login com email e senha incorretos', () => {

    // 2. Acessar o site
    cy.visit('https://automationexercise.com')

    // 3. Verifica que a home page está visível
    cy.url().should('include', 'automationexercise')
    cy.get('body').should('be.visible')
    cy.contains('Home').should('exist')

    // 4. Clica em "Signup / Login"
    cy.contains('Signup / Login').click()

    // 5. Verifica que "Login to your account" está visível
    cy.contains('Login to your account').should('be.visible')

    // 6. Insere e-mail e senha incorretos
    cy.get('input[data-qa="login-email"]').type('email_incorreto@teste.com')
    cy.get('input[data-qa="login-password"]').type('senhaErrada123')

    // 7. Clica em "Login"
    cy.get('button[data-qa="login-button"]').click()

    // 8. Verifica mensagem de erro
    cy.contains('Your email or password is incorrect!').should('be.visible')
  })
})

//Test Case4: Logout User
describe('Trabalho final WEB- Automation Exercise - Test Case 4', () => {
  it('Fazer login e logout com sucesso', () => {

    // 2. Acessar o site
    cy.visit('https://automationexercise.com')

    // 3. Verifica que a home page está visível
    cy.url().should('include', 'automationexercise')
    cy.get('body').should('be.visible')
    cy.contains('Home').should('exist')

    // 4. Clica em 'Signup / Login'
    cy.contains('Signup / Login').should('be.visible').click()

    // 5. Verifica que "Login to your account" está visível
    cy.contains('Login to your account').should('be.visible')

    // 6. Insere e-mail e senha corretos
    cy.get('input[data-qa="login-email"]').type('qa-auto-test@auto-test.com')
    cy.get('input[data-qa="login-password"]').type('123456')

    // 7. Clica no botão 'Login'
    cy.get('button[data-qa="login-button"]').click()

    // 8. Verifica que "Logged in as username" está visível
    cy.contains('Logged in as QA Auto Test').should('be.visible')

    // 9. Clica no botão 'Logout'
    cy.contains('Logout').should('be.visible').click()

    // 10. Verifica que o usuário foi redirecionado para a página de login
    cy.url().should('include', '/login')
    cy.contains('Login to your account').should('be.visible')
  })
})


//Test Case5: Register User with existing email
describe('Trabalho final WEB- Automation Exercise - Test Case 5', () => {

  it('Exibir erro ao tentar cadastrar um e-mail já registrado', () => {
    // 2. Acessa o site
    cy.visit('https://automationexercise.com')

    // 3. Verifica que a home page está visível
    cy.url().should('include', 'automationexercise')
    cy.get('body').should('be.visible')
    cy.contains('Home').should('exist')

    // 4. Clica no botão "Signup / Login"
    cy.contains('Signup / Login').click()

    // 5. Verifica que o texto "New User Signup!" está visível
    cy.contains('New User Signup!').should('be.visible')

    // 6. Insere nome e e-mail já registrado
    cy.get('input[data-qa="signup-name"]').type('Bárbara Teste')
    cy.get('input[data-qa="signup-email"]').type('qa-auto-test@auto-test.com')

    // 7. Clica no botão "Signup"
    cy.get('button[data-qa="signup-button"]').click()

    // 8. Verifica a mensagem de erro
    cy.contains('Email Address already exist!').should('be.visible')
  })
})


//Test Case6: Contact Us Form
describe('Trabalho final WEB- Automation Exercise - Test Case 6', () => {

  it('Enviar mensagem de contato com sucesso', () => {

    // 2. Acessa o site
    cy.visit('https://automationexercise.com')

    // 3. Verifica que a home page está visível
    cy.url().should('include', 'automationexercise')
    cy.get('body').should('be.visible')
    cy.contains('Home').should('exist')

    // 4. Clica no botão "Contact Us"
    cy.contains('Contact us').click()

    // 5. Verifica que o texto "GET IN TOUCH" está visível
    cy.contains('Get In Touch').should('be.visible')

    // 6. Preenche nome, e-mail, assunto e mensagem
    cy.get('input[data-qa="name"]').type('QA Auto Test')
    cy.get('input[data-qa="email"]').type('qa-auto-test@auto-test.com')
    cy.get('input[data-qa="subject"]').type('Mensagem de teste')
    cy.get('textarea[data-qa="message"]').type('Essa é uma mensagem de teste.')

    // 7. Faz upload de um arquivo
    const filePath = 'ImageTest.jpg' // o arquivo deve estar dentro da pasta "cypress/fixtures"
    cy.get('input[name="upload_file"]').selectFile(filePath)

    // 8. Clica em "Submit"
    cy.get('input[data-qa="submit-button"]').click()

    // 9. Confirma o alerta (popup) que aparece
    cy.on('window:confirm', () => true)

    // 10. Verifica mensagem de sucesso
    cy.contains('Success! Your details have been submitted successfully.').should('be.visible')

    // 11. Clica no botão "Home"
    cy.contains('Home').click()

    // 12. Verifica que voltou para a página inicial
    cy.url().should('include', 'automationexercise.com')
    cy.contains('Home').should('exist')
  })
})

//Test Case8: Verify All Products and product detail page
describe('Trabalho final WEB- Automation Exercise - Test Case 8', () => {

  it('Exibir corretamente os detalhes do primeiro produto', () => {
    // 2. Acessa o site
    cy.visit('https://automationexercise.com')

    // 3. Verifica que a home page está visível
    cy.url().should('include', 'automationexercise')
    cy.get('body').should('be.visible')
    cy.contains('Home').should('exist')

    // 4. Clica no botão "Products"
    cy.contains('Products').click()

    // 5. Verifica que o usuário foi redirecionado para a página "All Products"
    cy.url().should('include', '/products')
    cy.contains('All Products').should('be.visible')

    // 6. Verifica que a lista de produtos está visível
    cy.get('.features_items .product-image-wrapper').should('be.visible')

    // 7. Clica em "View Product" do primeiro produto
    cy.get('.features_items .product-image-wrapper').first().contains('View Product').click()

    // 8. Verifica que o usuário foi direcionado à página de detalhes do produto
    cy.url().should('include', '/product_details')

    // 9. Verifica que os detalhes do produto estão visíveis
    cy.get('.product-information').within(() => {
      cy.get('h2').should('be.visible') // Nome do produto
      cy.contains('Category').should('be.visible')
      cy.contains('Rs.').should('be.visible') // Preço
      cy.contains('Availability:').should('be.visible')
      cy.contains('Condition:').should('be.visible')
      cy.contains('Brand:').should('be.visible')
    })
  })
})

//Test Case9: Search Product
describe('Trabalho final WEB- Automation Exercise - Test Case 9', () => {
  it('Pesquisar um produto e exibir os resultados corretamente', () => {
    // 2. Acessa o site
    cy.visit('https://automationexercise.com')

    // 3. Verifica que a home page está visível
    cy.url().should('include', 'automationexercise')
    cy.get('body').should('be.visible')
    cy.contains('Home').should('exist')

    // 4. Clica no botão "Products"
    cy.contains('Products').click()

    // 5. Verifica que o usuário foi redirecionado para a página "All Products"
    cy.url().should('include', '/products')
    cy.contains('All Products').should('be.visible')

    // 6. Digita o nome do produto no campo de busca e clica em "Search"
    cy.get('#search_product').type('Tshirt')
    cy.get('#submit_search').click()

    // 7. Verifica que o texto "Searched Products" está visível
    cy.contains('Searched Products').should('be.visible')

    // 8. Verifica que os produtos relacionados à busca estão visíveis
    cy.get('.features_items .product-image-wrapper')
      .should('exist')
      .and('be.visible')

    // 9. Verifica se cada produto exibido contém o nome pesquisado
    cy.get('.features_items .productinfo.text-center p').each(($el) => {
      cy.wrap($el).invoke('text').then((text) => {
        console.log(text)
        expect(text.toLowerCase()).to.include('shirt')
      })
    })
  })
})


//Test Case10: Verify Subscription in home page
describe('Trabalho final WEB- Automation Exercise - Test Case 10', () => {

  it('Realizar a inscrição com sucesso no campo Subscription do rodapé', () => {
    // 2. Acessa o site
    cy.visit('https://automationexercise.com', { timeout: 80000 })

    // 3. Verifica que a home page está visível
    cy.url().should('include', 'automationexercise')
    cy.get('body').should('be.visible')
    cy.contains('Home').should('exist')

    // 4. Faz scroll até o rodapé
    cy.scrollTo('bottom')

    // 5. Verifica o texto "SUBSCRIPTION"
    cy.contains('Subscription').should('be.visible')

    // 6. Digita o e-mail e clica no botão de envio (ícone de seta)
    cy.wait(2000)
    cy.get('#susbscribe_email').should('be.visible')
    cy.get('#susbscribe_email').type('qa-auto-test@auto-test.com')
    cy.get('#subscribe').click()

    // 7. Verifica mensagem de sucesso
    cy.contains('You have been successfully subscribed!').should('be.visible')
   })
 })

//Test Case15: Place Order: Register before Checkout
describe('Trabalho final WEB- Automation Exercise - Test Case 15', () => {

  it('Criar conta, realizar compra e deletar conta com sucesso', () => {
    const timestamp = new Date().getTime();

    // 2. Acessa o site
    cy.visit('https://automationexercise.com')

    // 3. Verifica que a home page está visível
    cy.url().should('include', 'automationexercise')
    cy.get('body').should('be.visible')
    cy.contains('Home').should('exist')

    // 4. Clica no botão "Signup / Login"
    cy.contains('Signup / Login').click()

    // 5. Preenche os campos de cadastro e cria conta
    const nome = `Bárbara TesteAutoWEB${timestamp}`
    const email = `barbara_${timestamp}@teste.com`
    cy.get('input[data-qa="signup-name"]').type(nome)
    cy.get('input[data-qa="signup-email"]').type(email)
    cy.get('button[data-qa="signup-button"]').click()

    // 6. Preenche formulário de criação de conta
    cy.get('#id_gender2').check()
    cy.get('input[data-qa="password"]').type('senha123')
    cy.get('#days').select('10')
    cy.get('#months').select('May')
    cy.get('#years').select('1991')
    cy.get('input[data-qa="first_name"]').type('Bárbara')
    cy.get('input[data-qa="last_name"]').type('Qa TesteAutoWEB')
    cy.get('input[data-qa="address"]').type('Rua TesteAutoWEB, 123')
    cy.get('select[data-qa="country"]').select('Canada')
    cy.get('input[data-qa="state"]').type('Ontario')
    cy.get('input[data-qa="city"]').type('Toronto')
    cy.get('input[data-qa="zipcode"]').type('12345')
    cy.get('input[data-qa="mobile_number"]').type('11999999999')
    cy.get('button[data-qa="create-account"]').click()


    // 7. Verifica criação da conta
    cy.contains('Account Created!').should('be.visible')
    cy.get('a[data-qa="continue-button"]').click()

    // 8. Verifica login do usuário
    cy.contains('Logged in as Bárbara').should('be.visible')

    // 9. Adiciona produtos ao carrinho
    cy.contains('Products').click()
    cy.get('.features_items .product-image-wrapper').first().trigger('mouseover')
    cy.contains('Add to cart').first().click()
    cy.contains('Continue Shopping').click()
    // cy.get('.features_items .product-image-wrapper').eq(1).trigger('mouseover')
    // cy.contains('Add to cart', { timeout: 10000 }).eq(1).click()
    cy.contains('Cart').click()

    // 10. Verifica que a página do carrinho é exibida
    cy.url().should('include', '/view_cart')
    cy.contains('Shopping Cart').should('be.visible')

    // 11. Clica em "Proceed To Checkout"
    cy.contains('Proceed To Checkout').click()

    // 12. Verifica detalhes de endereço e revisão do pedido
    cy.contains('Address Details').should('be.visible')
    cy.contains('Review Your Order').should('be.visible')

    // 13. Adiciona comentário e finaliza pedido
    cy.get('textarea[name="message"]').type('Por favor, entregar o mais rápido possível.')
    cy.contains('Place Order').click()

    // 14. Preenche dados de pagamento
    cy.get('input[data-qa="name-on-card"]').type('Bárbara QA Test')
    cy.get('input[data-qa="card-number"]').type('4111111111111111')
    cy.get('input[data-qa="cvc"]').type('123')
    cy.get('input[data-qa="expiry-month"]').type('12')
    cy.get('input[data-qa="expiry-year"]').type('2028')
    cy.get('button[data-qa="pay-button"]').click()

    // 15. Verifica mensagem de sucesso da compra
    cy.contains('Congratulations! Your order has been confirmed!').should('be.visible')

    // 16. Exclui a conta
    cy.contains('Delete Account').click()

    // 17. Verifica exclusão da conta
    cy.contains('Account Deleted!').should('be.visible')
    cy.get('a[data-qa="continue-button"]').click()
  })
})



