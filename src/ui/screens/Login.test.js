import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import authService from '../../services/authService';
import { logout } from '../../store/slices/authSlice';
import { store } from '../../store/store';
import Login from './Login';

jest.mock('../../services/authService', () => ({
  __esModule: true,
  default: { login: jest.fn() },
}));

test('signs in with the demo account from the demo button', async () => {
  authService.login.mockResolvedValue({
    token: 'demo-token',
    user: { id: 'employee-001', email: 'employee@company.com', role: 'employee' },
  });
  store.dispatch(logout());

  const { unmount } = render(
    <Provider store={store}>
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Login />
      </MemoryRouter>
    </Provider>
  );

  fireEvent.click(screen.getByRole('button', { name: /try the demo account/i }));

  await waitFor(() => {
    expect(authService.login).toHaveBeenCalledWith({
      email: 'employee@company.com',
      password: 'password123',
    });
    expect(store.getState().auth.isAuthenticated).toBe(true);
  });

  unmount();
  store.dispatch(logout());
});
