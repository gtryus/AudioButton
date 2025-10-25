import { useRef, useState } from "react";
import Stack from "@mui/material/Stack";
import IconButton, { type IconButtonProps } from "@mui/material/IconButton";
import { styled } from "@mui/material";
import { FaPlay, FaPause } from "react-icons/fa";
import "./AudioButton.css";

// see: https://mui.com/material-ui/customization/how-to-customize/
interface StyledIconButtonProps extends IconButtonProps {
  buttonSize?: number;
  bgColor?: string;
}
const StyledIconButton = styled(IconButton, {
  shouldForwardProp: prop => prop !== "buttonSize" && prop !== "bgColor",
})<StyledIconButtonProps>(({ buttonSize, bgColor, theme }) => ({
  width: buttonSize ? `${buttonSize}px` : "40px",
  height: buttonSize ? `${buttonSize}px` : "40px",
  backgroundColor: bgColor || "lightgray",
  color: theme.palette.getContrastText(bgColor || "lightgray") || "white",
}));

export interface AudioButtonProps extends IconButtonProps {
  src: string;
  buttonSize?: number;
  bgColor?: string;
}

export default function AudioButton(props: AudioButtonProps) {
  const { src, buttonSize = 40, bgColor = "lightgray" } = props;
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);

  const toggle = () => {
    if (!playing) {
      audioRef.current?.play();
    } else {
      audioRef.current?.pause();
    }
  };

  return (
    <Stack className="audioButton-wrapper">
      <StyledIconButton
        {...props}
        buttonSize={buttonSize}
        bgColor={bgColor}
        className={`audioButton ${playing ? 'playing' : ''}`}
        onClick={() => {
          toggle();
          setPlaying(!playing);
        }}
      >
        {playing ? <FaPause size={buttonSize/2} /> : <FaPlay size={buttonSize/2} />}
      </StyledIconButton>
      <audio ref={audioRef} src={src} onEnded={() => setPlaying(false)} />
    </Stack>
  );
}
