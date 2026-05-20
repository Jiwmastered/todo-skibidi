// Shared primitive components

import React from 'react';
import CheckSvg from '../../assets/icons/TableGroupMax-H-3/Check.svg';

/* ── CheckBox ─────────────────────────────────────────────── */
interface CheckBoxProps {
  checked: boolean;
  onClick: () => void;
  title?: string;
}

export function CheckBox({ checked, onClick, title }: CheckBoxProps) {
  return (
    <button
      type="button"
      className={`check-box ${checked ? 'checked' : ''}`}
      onClick={onClick}
      title={title}
    >
      {checked && <img src={CheckSvg} alt="checked" />}
    </button>
  );
}

/* ── Spinner ──────────────────────────────────────────────── */
export function Spinner() {
  return (
    <div className="loading-overlay">
      <div className="spinner" />
    </div>
  );
}

/* ── StatusBadge ──────────────────────────────────────────── */
interface StatusBadgeProps {
  label: string;
  online: boolean;
  icon: string;
}

export function StatusBadge({ label, online, icon }: StatusBadgeProps) {
  return (
    <div className={`status-badge ${online ? 'online' : 'offline'}`}>
      <span className="status-badge-text">{label}</span>
      <img className="status-badge-icon" src={icon} alt="" />
    </div>
  );
}

/* ── Button ───────────────────────────────────────────────── */
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'gold' | 'blue' | 'red' | 'cancel' | 'pill-confirm' | 'pill-cancel';
  icon?: React.ReactNode;
}

export function Button({
  className = '',
  variant = 'gold',
  icon,
  children,
  style,
  ...props
}: ButtonProps) {
  let variantClass = '';
  switch (variant) {
    case 'gold':
      variantClass = 'btn-gold';
      break;
    case 'blue':
      variantClass = 'btn-blue';
      break;
    case 'red':
      variantClass = 'btn-red';
      break;
    case 'pill-confirm':
      variantClass = 'ant-btn-figma-confirm';
      break;
    case 'pill-cancel':
      variantClass = 'ant-btn-figma-cancel';
      break;
    default:
      variantClass = 'btn-gold';
  }

  return (
    <button
      className={`btn ${variantClass} ${className}`}
      style={style}
      {...props}
    >
      {icon && <span className="btn-icon" style={{ display: 'inline-flex', alignItems: 'center' }}>{icon}</span>}
      <span className="btn-text">{children}</span>
    </button>
  );
}

/* ── Input ────────────────────────────────────────────────── */
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  onPressEnter?: () => void;
}

export function Input({ className = '', onPressEnter, ...props }: InputProps) {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && onPressEnter) {
      onPressEnter();
    }
    if (props.onKeyDown) {
      props.onKeyDown(e);
    }
  };

  return (
    <input
      className={`custom-input ${className}`}
      onKeyDown={handleKeyDown}
      {...props}
    />
  );
}
