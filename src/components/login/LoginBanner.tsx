import LogoSvg from '../../assets/icons/Logo.svg';

export function LoginBanner() {
  return (
    <header className="login-banner">
      <div className="dotted-grid" />
      <img className="login-banner-logo" src={LogoSvg} alt="PowerList Logo" />
    </header>
  );
}
