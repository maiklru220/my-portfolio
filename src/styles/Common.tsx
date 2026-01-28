import { theme } from './Theme';

type FontPropsType = {
	family?: string;
	weight?: number;
	color?: string;
	lineHeight?: number;
	Fmin?: number;
	Fmax?: number;
};

export const Font = ({
	family,
	weight,
	color,
	lineHeight,
	Fmin,
	Fmax,
}: FontPropsType) => `
    font-family: ${family || 'Poppins'};
    font-weight: ${weight || 400};
    color: ${color || theme.colors.font};
    line-height: ${lineHeight || 1.2};
    font-size: calc(${Fmin}px + (${Fmax} - ${Fmin}) * ((100vw - 360px) / (1440 - 360)));
`;
