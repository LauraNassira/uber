// Dados simulados da API da Uber
const mockUberProducts = [
    {
        product_id: "1",
        description: "Viagem econômica para até 4 passageiros",
        display_name: "UberX",
        capacity: 4,
        price_details: {
            cost_per_minute: 0.35,
            cost_per_distance: 1.75,
            base_fare: 2.50,
            minimum_fare: 7.00,
            cancellation_fee: 5.00,
            currency: "BRL"
        }
    },
    {
        product_id: "2",
        description: "Carros mais novos e confortáveis com motoristas experientes",
        display_name: "Uber Comfort",
        capacity: 4,
        price_details: {
            cost_per_minute: 0.45,
            cost_per_distance: 2.15,
            base_fare: 3.00,
            minimum_fare: 9.00,
            cancellation_fee: 7.00,
            currency: "BRL"
        }
    },
    {
        product_id: "3",
        description: "Viagem premium em carros de luxo",
        display_name: "Uber Black",
        capacity: 4,
        price_details: {
            cost_per_minute: 0.65,
            cost_per_distance: 3.75,
            base_fare: 8.00,
            minimum_fare: 15.00,
            cancellation_fee: 10.00,
            currency: "BRL"
        }
    },
    {
        product_id: "4",
        description: "Viagem econômica para grupos maiores",
        display_name: "UberXL",
        capacity: 6,
        price_details: {
            cost_per_minute: 0.55,
            cost_per_distance: 2.85,
            base_fare: 4.00,
            minimum_fare: 11.00,
            cancellation_fee: 7.00,
            currency: "BRL"
        }
    }
];

// Elementos do DOM
const elements = {
    searchBtn: document.getElementById('searchBtn'),
    loading: document.getElementById('loading'),
    resultsSection: document.getElementById('resultsSection'),
    productsContainer: document.getElementById('productsContainer'),
    cityCheckbox: document.getElementById('cityCheckbox'),
    countryCheckbox: document.getElementById('countryCheckbox')
};

// Função para simular busca na API da Uber
async function searchProducts() {
    // Mostrar loading
    elements.loading.style.display = 'block';
    elements.searchBtn.disabled = true;
    elements.resultsSection.style.display = 'none';

    try {
        // Simular delay de rede
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Em um cenário real, aqui faríamos a chamada à API real:
        // const response = await fetch(`https://api.uber.com/v1.2/products?latitude=-23.5505&longitude=-46.6333`);
        // const data = await response.json();
        // const products = data.products;
        
        // Usando dados simulados para demonstração
        const products = mockUberProducts;
        
        // Exibir resultados
        displayProducts(products);
        elements.resultsSection.style.display = 'block';
        
    } catch (error) {
        console.error('Erro ao buscar produtos:', error);
        showError('Erro ao conectar com a API da Uber');
    } finally {
        elements.loading.style.display = 'none';
        elements.searchBtn.disabled = false;
    }
}

// Função para exibir produtos na tela
function displayProducts(products) {
    if (!products || products.length === 0) {
        elements.productsContainer.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 40px;">
                <i class="fas fa-car-crash" style="font-size: 3rem; color: #6c757d; margin-bottom: 20px;"></i>
                <h3 style="color: #e9ecef; margin-bottom: 15px;">Nenhum produto encontrado</h3>
                <p style="color: #adb5bd;">Não foram encontrados produtos para a localização selecionada.</p>
            </div>
        `;
        return;
    }

    elements.productsContainer.innerHTML = products.map(product => `
        <div class="product-card">
            <div class="product-header">
                <h3 class="product-name">${product.display_name}</h3>
                <p class="product-description">${product.description}</p>
            </div>
            <div class="product-details">
                <div class="product-detail">
                    <span class="detail-label">Capacidade:</span>
                    <span class="detail-value">${product.capacity} passageiros</span>
                </div>
                <div class="product-detail">
                    <span class="detail-label">Tarifa base:</span>
                    <span class="detail-value price">${product.price_details.currency} ${product.price_details.base_fare.toFixed(2)}</span>
                </div>
                <div class="product-detail">
                    <span class="detail-label">Tarifa mínima:</span>
                    <span class="detail-value price">${product.price_details.currency} ${product.price_details.minimum_fare.toFixed(2)}</span>
                </div>
                <div class="product-detail">
                    <span class="detail-label">Custo por minuto:</span>
                    <span class="detail-value price">${product.price_details.currency} ${product.price_details.cost_per_minute.toFixed(2)}</span>
                </div>
                <div class="product-detail">
                    <span class="detail-label">Custo por km:</span>
                    <span class="detail-value price">${product.price_details.currency} ${product.price_details.cost_per_distance.toFixed(2)}</span>
                </div>
                <div class="product-detail">
                    <span class="detail-label">Taxa de cancelamento:</span>
                    <span class="detail-value price">${product.price_details.currency} ${product.price_details.cancellation_fee.toFixed(2)}</span>
                </div>
            </div>
        </div>
    `).join('');
}

// Função para mostrar erro
function showError(message) {
    elements.productsContainer.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 40px;">
            <i class="fas fa-exclamation-triangle" style="font-size: 3rem; color: #dc3545; margin-bottom: 20px;"></i>
            <h3 style="color: #e9ecef; margin-bottom: 15px;">Erro</h3>
            <p style="color: #adb5bd;">${message}</p>
        </div>
    `;
    elements.resultsSection.style.display = 'block';
}

// Event Listeners
document.addEventListener('DOMContentLoaded', function() {
    elements.searchBtn.addEventListener('click', searchProducts);
    
    // Adicionar evento de Enter no campo de cidade (se houver)
    const cityInput = document.getElementById('cityInput');
    if (cityInput) {
        cityInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                searchProducts();
            }
        });
    }
});

// Inicialização
console.log('Uber API Explorer carregado com sucesso!');