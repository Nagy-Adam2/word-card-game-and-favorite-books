import React, { useState, lazy, Suspense } from 'react';
import { useRouteMatch } from 'react-router-dom';

/** Props for the AuthView component. */
interface IProps {
  /** Callback function to execute on successful authentication. */
  onAuthSuccess: () => void;
  /** Callback function to notify parent about successful registration with display name. */
  onRegistrationSuccess: (displayName: string) => void;
}

/**
 * This component dynamically loads and manages switching between the Login and Registration forms
 * based on the language specified in the URL.
 */
const Auth: React.FC<IProps> = ({ onAuthSuccess, onRegistrationSuccess }) => {
  const [isLoginView, setIsLoginView] = useState(true);
  const match = useRouteMatch();

  // Extract the language code (e.g., 'hun', 'eng', 'deu') from the URL path.
  const lang = match.path.split('/')[1] || 'hun'; // Default to 'hun' if not found

  // Dynamically import components based on the language. React.lazy requires a default export.
  const Login = lazy(() => import(`./${lang}/Login`));
  const Registration = lazy(() => import(`./${lang}/Registration`));

  // Define loading texts for different languages.
  const loadingTexts: { [key: string]: string } = {
    hun: 'Betöltés...',
    eng: 'Loading...',
    deu: 'Wird geladen...',
  };

  // A simple, language-specific loading indicator shown while the component is being fetched.
  const loadingFallback = <div>{loadingTexts[lang] || loadingTexts['hun']}</div>;

  return (
    <Suspense fallback={loadingFallback}>
      {isLoginView ? (
        <Login 
          onAuthSuccess={onAuthSuccess} 
          onSwitchToRegister={() => setIsLoginView(false)} 
        />
      ) : (
        <Registration 
          onSwitchToLogin={() => setIsLoginView(true)} 
          onRegistrationSuccess={onRegistrationSuccess}
        />
      )}
    </Suspense>
  );
};

export default Auth;