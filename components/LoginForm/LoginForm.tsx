'use client';

import { useActionState, useState, type ChangeEvent, type FocusEvent, type FormEvent } from 'react';
import { useFormStatus } from 'react-dom';

import { loginAction, type LoginState } from '@/app/actions/auth';
import Notification from '@/components/Notification/Notification';
import { validateField } from '@/lib/validation';

import styles from './LoginForm.module.scss';

type FieldErrors = {
  username: string | null;
  password: string | null;
};

const initialState: LoginState = { error: undefined };

type SubmitButtonProps = {
  disabled: boolean;
};

function SubmitButton({ disabled }: SubmitButtonProps) {
  const { pending } = useFormStatus();

  return (
    <button className={styles.submit} type="submit" disabled={pending || disabled}>
      {pending ? 'Signing in...' : 'Login'}
    </button>
  );
}

export default function LoginForm() {
  const [state, formAction] = useActionState(loginAction, initialState);
  const [values, setValues] = useState({ username: '', password: '' });
  const [errors, setErrors] = useState<FieldErrors>({ username: null, password: null });
  const usernameError = validateField(values.username, 'Username');
  const passwordError = validateField(values.password, 'Password');
  const isValid = !usernameError && !passwordError;

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FieldErrors]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const handleBlur = (event: FocusEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    const label = name === 'username' ? 'Username' : 'Password';
    const error = validateField(value, label);
    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    if (!isValid) {
      event.preventDefault();
      setErrors({ username: usernameError, password: passwordError });
    }
  };

  return (
    <form action={formAction} className={styles.form} noValidate onSubmit={handleSubmit}>
      <div className={styles.field}>
        <label className={styles.label} htmlFor="username">
          Username
        </label>
        <input
          className={styles.input}
          id="username"
          name="username"
          type="text"
          value={values.username}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Enter username"
          minLength={3}
          required
        />
        {errors.username ? <span className={styles.errorText}>{errors.username}</span> : null}
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="password">
          Password
        </label>
        <input
          className={styles.input}
          id="password"
          name="password"
          type="password"
          value={values.password}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Enter password"
          minLength={3}
          required
        />
        {errors.password ? <span className={styles.errorText}>{errors.password}</span> : null}
      </div>

      {state.error ? <Notification variant="error" message={state.error} /> : null}

      <SubmitButton disabled={!isValid} />
    </form>
  );
}
