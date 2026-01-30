
import { render, screen, waitFor } from '@testing-library/react';
import ProductPage from './ProductDisplays';
import { MemoryRouter, Routes, Route } from 'react-router-dom';

// Mock global fetch
global.fetch = jest.fn();

describe('ProductDisplays Component', () => {
  beforeEach(() => {
    fetch.mockClear();
  });

  test('crashes when size or colour is null', async () => {
    const mockProduct = {
      image: 'test.jpg',
      name: 'Test Product',
      price: 100,
      description: 'Test Description',
      rating: 4.5,
      totalReviews: 10,
      // Missing size and colour, or null
      size: null, 
      colour: null,
      galleries: [],
      category: ['Men', 'T-Shirt']
    };

    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ data: mockProduct }),
    });

    try {
        render(
            <MemoryRouter initialEntries={['/product/1']}>
              <Routes>
                <Route path="/product/:id" element={<ProductPage />} />
              </Routes>
            </MemoryRouter>
          );
    } catch (e) {
        // We expect a crash here, but React might catch it in ErrorBoundary or console.error.
        // Jest might fail the test if there's an unhandled exception.
    }

    // If it renders "Loading...", wait for it to finish
    // It should eventually try to access selectedProduct.size.map and crash
    
    // We try to find something that appears AFTER the crash point (e.g. Add to Cart button)
    await waitFor(() => {
        expect(screen.getByText(/Add to Cart/i)).toBeInTheDocument();
    });
  });
});
