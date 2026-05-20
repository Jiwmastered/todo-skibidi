import LogoSvg from '../../assets/icons/Logo.svg';
// import BannerDotted from '/BannerDotted';

export function LoginBanner() {
  return (
    <header className="flex">
      {/* <div className="dotted-grid" /> */}
      <img src="/BannerDotted.svg" alt="" className='absolute w-screen object-cover object-bottom max-h-[20vh]' />
      <img className="login-banner-logo top-10 left-10 absolute" src={LogoSvg} alt="PowerList Logo" />
    </header>
  );
}
