import { FlatList } from 'react-native';
import RecommendationCard from './RecommendationCard';
import { spaces } from '@/styles';

type Props = {
    data: any[];
    pinnedIds: string[];
    onTogglePin: (id: string) => void;
};

export default function RecommendationList({
                                               data,
                                               pinnedIds,
                                               onTogglePin,
                                           }: Props) {
    return (
        <FlatList
            data={data}
            keyExtractor={(item) =>
                item.id ?? item.recommendation_id
            }
            contentContainerStyle={spaces.spaceMd}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => {
                const id = item.id ?? item.recommendation_id;

                return (
                    <RecommendationCard
                        recommendation={item}
                        pinned={pinnedIds.includes(id)}
                        onTogglePin={() => onTogglePin(id)}
                    />
                );
            }}
        />
    );
}
