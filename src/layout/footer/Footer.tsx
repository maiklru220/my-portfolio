import React from 'react';
import { FlexWrapper } from '../../components/FlexWrapper';
import { Icon } from '../../components/icon/Icon';
import { S } from './Footer_Styles';

const sotialItemsData = [
	{
		iconId: 'instagramm',
	},
	{
		iconId: 'telegramm',
	},
	{
		iconId: 'vk',
	},
	{
		iconId: 'linkedin',
	},
];

export const Footer: React.FC = () => {
	return (
		<S.Footer>
			<FlexWrapper direction={'column'} align={'center'}>
				<S.Name>Michael</S.Name>
				<S.SotialList>
					{sotialItemsData.map((s, index) => {
						return (
							<S.SotialItem key={index}>
								<S.SotialLink>
									<Icon
										// height={'21px'}
										// width={'21px'}
										// viewBox={'0 0 21px 21px'}
										iconId={s.iconId}
									/>
								</S.SotialLink>
							</S.SotialItem>
						);
					})}
				</S.SotialList>
				<S.Copiright>
					© 2026 Michael Bondarenko, All Rights Reserved.
				</S.Copiright>
			</FlexWrapper>
		</S.Footer>
	);
};
