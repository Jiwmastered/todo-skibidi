# TodoList Frontend - Figma Design Context & Component Library

This document contains the extracted Figma design contexts for all the major components in the `todo-skibidi` project. This serves as a reference for the visual design tokens, layout, and CSS used in the target application. Below you will find the exact React code implementations (styled with Tailwind CSS) mapped directly from the Figma designs.

## Layout Components

### Banner (`29:635`)
```tsx
function Banner({ className, variant = "LargeBanner" }) {
  return (
    <div className={className || "content-stretch flex flex-col gap-[10px] h-[225px] items-start px-[95px] py-[60px] relative w-[1440px]"}>
      <div className="-translate-x-1/2 absolute h-[225px] left-1/2 top-0 w-[1440px]">
        {/* Background Graphic */}
      </div>
      <Logo className="h-[70px] relative shrink-0 w-[108px]" />
    </div>
  );
}
```

### Footer (`27:378`)
```tsx
export default function Footer({ className }) {
  return (
    <div className={className || "h-[61px] overflow-clip relative w-[1440px]"}>
      {/* Decorative Vector */}
    </div>
  );
}
```

### Sidebar (`27:579`)
```tsx
export default function Sidebar({ className }) {
  return (
    <div className={className || "bg-[#1e1e1e] border-[#ff9204] border-[0.5px] border-solid content-stretch flex flex-col gap-[19px] h-[820px] items-center overflow-clip px-[22px] py-[20px] relative w-[356px]"}>
      <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
        <p className="font-['TASA_Orbiter:Bold'] font-bold text-[#b1aeaa] text-[14px]">
          MY LISTS
        </p>
        <div className="bg-white flex items-center justify-center rounded-[13.217px] size-[33px]">
           {/* Menu Icon */}
        </div>
      </div>
      {/* Sidebar Buttons Go Here */}
    </div>
  );
}
```

## UI Elements

### Button (`16:538`)
```tsx
type ButtonProps = {
  className?: string;
  text?: string;
};

function Button({ className, text = "DELETE" }: ButtonProps) {
  return (
    <div className={className || "bg-[#ae7933] border-[#ff9204] border-[0.5px] border-solid content-stretch flex gap-[3px] items-center justify-center px-[5px] py-[4px] relative rounded-[4px]"}>
      <p className="font-['TASA_Orbiter:Bold'] font-bold leading-[0.8] relative shrink-0 text-[12px] text-white whitespace-nowrap">
        {text}
      </p>
    </div>
  );
}
```

### SidebarButton (`14:170`)
```tsx
type SidebarButtonProps = {
  className?: string;
  badgeText?: string;
  title?: string;
  variant?: "Default" | "Selected" | "NewList";
};

function SidebarButton({ className, badgeText = "37", title = "New List", variant = "Default" }: SidebarButtonProps) {
  const isDefault = variant === "Default";
  const isNewList = variant === "NewList";
  const isSelected = variant === "Selected";

  return (
    <div className={className || `border-[0.5px] border-solid content-stretch flex items-center justify-between px-[19px] py-[5px] relative ${isSelected ? "bg-[#684518] border-[#ff9204] drop-shadow-[0px_4px_6.15px_rgba(0,0,0,0.24)] h-[34px] rounded-[5px] w-[302px]" : isNewList ? "bg-[#3555a6] border-[#5585ff] drop-shadow-[0px_4px_6.15px_rgba(0,0,0,0.09)] h-[40px] rounded-[15px] w-[312px]" : "bg-[#2b2a29] border-[rgba(87,87,87,0.5)] drop-shadow-[0px_4px_6.15px_rgba(0,0,0,0.09)] rounded-[5px] w-[302px]"}`}>
      <p className={`font-['TASA_Orbiter:Medium'] font-medium text-[18px] ${isNewList ? "text-white" : "text-[#b1aeaa]"}`}>
        {title}
      </p>
      {/* Badge container with Check circle */}
    </div>
  );
}
```

### Checked (Checkbox Component) (`16:1016`)
```tsx
type CheckedProps = {
  className?: string;
  checked?: boolean;
};

function Checked({ className, checked = true }: CheckedProps) {
  return (
    <div className={className || "bg-[#ae7933] border border-[rgba(255,255,255,0.5)] border-solid content-stretch flex items-center justify-center p-px relative rounded-[5px] size-[21px]"}>
      <div className="relative shrink-0 size-[17px]">
         {/* Check Icon SVGs */}
      </div>
    </div>
  );
}
```

### StatusBadge (`27:748`)
```tsx
type StatusBadgeProps = {
  className?: string;
  status?: "Good";
  text?: string;
};

function StatusBadge({ className, status = "Good", text = "Text" }: StatusBadgeProps) {
  return (
    <div className={className || "bg-[#363534] border-[0.5px] border-[rgba(87,87,87,0.5)] border-solid content-stretch flex gap-[3px] items-center justify-center px-[5px] py-[4px] relative rounded-[4px]"}>
      <p className="font-['TASA_Orbiter:Bold'] font-bold leading-[0.8] text-[12px] text-[rgba(255,255,255,0.25)]">
        {text}
      </p>
    </div>
  );
}
```

### Badge (`6:241`)
```tsx
type BadgeProps = {
  className?: string;
  text?: string;
};

function Badge({ className, text = "TEXT" }: BadgeProps) {
  return (
    <div className={className || "bg-[#2c2a29] content-stretch flex items-center justify-center px-[5px] py-[4px] relative rounded-[4px]"}>
      <p className="font-['TASA_Orbiter:Bold'] font-bold leading-[0.8] text-[12px] text-[rgba(255,255,255,0.25)]">
        {text}
      </p>
    </div>
  );
}
```

### Field (`14:93`)
```tsx
function Field({ className, hasButton = false, sizing = "Filled" }) {
  return (
    <div className={className || "bg-[#373737] border-[0.5px] border-[rgba(255,255,255,0.25)] border-solid content-stretch flex gap-[10px] h-[37px] items-center overflow-clip px-[22px] py-[7px] relative rounded-[15px] shadow-[0px_4px_10.8px_0px_rgba(0,0,0,0.25)] w-[213px]"}>
      <Data className="content-stretch flex flex-[1_0_0] items-center min-w-px relative" />
      <div className="bg-[#2c2a29] content-stretch flex items-center justify-center px-[5px] py-[4px] relative rounded-[4px] shrink-0">
        <p className="font-['TASA_Orbiter:Bold'] font-bold leading-[0.8] text-[12px] text-[rgba(255,255,255,0.25)]">
          EMAIL
        </p>
      </div>
    </div>
  );
}
```

### ShortAlert (`6:92`)
```tsx
function ShortAlert({ className, text = "Negative" }) {
  return (
    <div className={className || "bg-white content-stretch flex gap-[10px] items-center justify-center px-[26px] py-[10px] relative rounded-[25px]"}>
      {/* Cross Icon */}
      <p className="font-['TASA_Orbiter:Bold'] font-bold leading-[normal] text-[#d43636] text-[16px]">
        {text}
      </p>
    </div>
  );
}
```

## Table Elements

### Col (Table Header) (`14:448`)
```tsx
function Col({ className, text = "Column" }) {
  return (
    <div className={className || "bg-white content-stretch flex flex-col items-center justify-center p-[10px] relative w-[70px]"}>
      <p className="font-['TASA_Orbiter:Bold'] font-bold leading-[normal] text-[#b1aeaa] text-[14px]">
        {text}
      </p>
    </div>
  );
}
```

### Cell (Table Data Cell) (`15:150`)
```tsx
type CellProps = {
  className?: string;
  show?: boolean;
  value?: string;
  variant?: "Default" | "Action" | "Index";
};

function Cell({ className, show = true, value = "Value", variant = "Default" }: CellProps) {
  const isAction = variant === "Action";
  const isIndex = variant === "Index";
  return (
    <div className={className || `content-stretch flex h-[33px] items-center p-[10px] relative ${isAction ? "bg-[#474746] gap-[5px] w-[163px]" : isIndex ? "bg-[#684518] border-[rgba(177,174,170,0.5)] border-r border-solid justify-center w-[78px]" : "bg-[#474746] border-[rgba(177,174,170,0.5)] border-r border-solid justify-center w-[78px]"}`}>
      {/* Logic to render Index number, Default Data, or Action buttons */}
    </div>
  );
}
```

### Data (Inner Text) (`29:670`)
```tsx
function Data({ className, datatype = "Number", value = "Value" }) {
  const isText = datatype === "Text";
  return (
    <div className={className || `content-stretch flex items-center relative ${isText ? "w-[163px]" : ""}`}>
      <p className="font-['TASA_Orbiter:Bold'] font-bold leading-[normal] text-[#d9d9d9] text-[14px]">
        {value}
      </p>
    </div>
  );
}
```

### Record (Table Row) (`28:455`)
```tsx
type RecordProps = {
  className?: string;
  state?: "Default" | "Hovered";
};

function Record({ className, state = "Default" }: RecordProps) {
  const isHovered = state === "Hovered";
  return (
    <div className={className || `content-stretch flex items-center overflow-clip relative rounded-[5px] w-[911px] ${isHovered ? "opacity-80" : ""}`}>
      <Cell className="bg-[#684518] border-[rgba(177,174,170,0.5)] border-r border-solid content-stretch flex h-[33px] items-center justify-center p-[10px] relative shrink-0 w-[44px]" value="1" variant="Index" />
      <div className={`border-[rgba(177,174,170,0.5)] border-r border-solid content-stretch flex h-[33px] items-center justify-center p-[10px] relative shrink-0 w-[78px] ${isHovered ? "bg-[rgba(177,174,170,0.5)]" : "bg-[#474746]"}`}>
          <Checked className="bg-[#ae7933] border border-[rgba(255,255,255,0.5)] border-solid content-stretch flex items-center justify-center p-px relative rounded-[5px] shrink-0 size-[21px]" />
      </div>
      <div className={`border-[rgba(177,174,170,0.5)] border-r border-solid content-stretch flex flex-[1_0_0] h-[33px] items-center min-w-px p-[10px] relative ${isHovered ? "bg-[rgba(177,174,170,0.5)]" : "bg-[#474746]"}`}>
          <p className="font-['TASA_Orbiter:Bold'] font-bold leading-[normal] text-[#d9d9d9] text-[14px]">Gasoline</p>
      </div>
      {/* Render Action Cell if Hovered */}
    </div>
  );
}
```
