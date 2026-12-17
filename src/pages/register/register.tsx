import { selectUserError } from '@selectors';
import { clearError, registerUser } from '@slices/user/user-slice';
import { RegisterUI } from '@ui-pages';
import { useEffect, useState, type SyntheticEvent } from 'react';

import { useDispatch, useSelector } from '@services/store';

import type { TRegisterData } from '@api';

export const Register = (): React.JSX.Element => {
  const dispatch = useDispatch();
  const error = useSelector(selectUserError);

  const [userName, setUserName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  useEffect(() => {
    dispatch(clearError());
  }, [dispatch]);

  const handleSubmit = (e: SyntheticEvent): void => {
    e.preventDefault();
    if (!email || !password || !userName) return;
    const data: TRegisterData = { email, password, name: userName };
    void dispatch(registerUser(data));
  };

  return (
    <RegisterUI
      errorText={error ?? undefined}
      email={email}
      userName={userName}
      password={password}
      setEmail={setEmail}
      setPassword={setPassword}
      setUserName={setUserName}
      handleSubmit={handleSubmit}
    />
  );
};
