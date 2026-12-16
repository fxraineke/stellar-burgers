import { selectUserError } from '@selectors';
import { clearError, loginUser } from '@slices/user/user-slice';
import { LoginUI } from '@ui-pages';
import { useEffect, useState, type SyntheticEvent } from 'react';

import { useDispatch, useSelector } from '@services/store';

import type { TLoginData } from '@api';

export const Login = (): React.JSX.Element => {
  const dispatch = useDispatch();
  const error = useSelector(selectUserError);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  useEffect(() => {
    dispatch(clearError());
  }, [dispatch]);

  const handleSubmit = (e: SyntheticEvent): void => {
    e.preventDefault();
    if (!email || !password) return;
    const data: TLoginData = { email, password };
    void dispatch(loginUser(data));
  };

  return (
    <LoginUI
      errorText={error ?? undefined}
      email={email}
      setPassword={setPassword}
      setEmail={setEmail}
      password={password}
      handleSubmit={handleSubmit}
    />
  );
};
