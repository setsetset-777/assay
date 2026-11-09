import ButtonIcon from "@/components/ButtonIcon";
import CloseSvg from "@/assets/svgs/icons/close.svg?react";

interface Props {
  className?: string;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
}

const ButtonClose = ({ className, onClick }: Props) => {
  return <ButtonIcon className={className} onClick={onClick} icon={CloseSvg} />;
};

export default ButtonClose;
