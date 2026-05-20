import { StatusBadge, Button } from '../ui';
import LogoSvg from '../../assets/icons/Logo.svg';
import ServerSvg from '../../assets/icons/Server.svg';

interface DashboardBannerProps {
  username: string;
  backendOnline: boolean;
  onLogout: () => void;
}

export function DashboardBanner({ username, backendOnline, onLogout }: DashboardBannerProps) {
  return (
    <header className="dashboard-banner">
      {/* <div className="dotted-grid" /> */}
      <div className='dotted-grid absolute inset-0 pointer-none w-screen h-full object-cover'/>
      <img className="banner-logo" src={LogoSvg} alt="PowerList" />
      <div className="banner-right">
        <div className="banner-status-group">
          <StatusBadge
            label={`BACKEND ${backendOnline ? 'GOOD' : 'OFFLINE'}`}
            online={backendOnline}
            icon={ServerSvg}
          />
          <StatusBadge
            label="DATABASE GOOD"
            online={true}
            icon={ServerSvg}
          />
        </div>
        <div className="banner-user-group">
          <span className="banner-username">{username.toUpperCase()}</span>
          <Button id="btn-logout" variant="red" className="ant-btn-figma-logout" onClick={onLogout}>
            LOGOUT
          </Button>
        </div>
      </div>
    </header>
  );
}
