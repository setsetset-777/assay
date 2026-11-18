import clsx from "clsx";

interface Props {
  className?: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
}

const ButtonIcon = ({ className, icon: IconComponent, onClick }: Props) => {
  return (
    <button className={clsx("button-icon", className)} onClick={onClick}>
      <IconComponent />
    </button>
  );
};

export default ButtonIcon;
