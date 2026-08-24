import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleProp,
  ViewStyle,
} from 'react-native';
import { colors, typography } from '../../design-system';

export interface Tab {
  key: string;
  label: string;
  count?: number;
  content: React.ReactNode;
}

interface TabsProps {
  tabs: Tab[];
  initialTab?: string;
  containerStyle?: StyleProp<ViewStyle>;
  tabButtonStyle?: StyleProp<ViewStyle>;
  active_tab: string;
  onPress: (tabKey: string) => void; // <- pass tab key
}

const Tabs: React.FC<TabsProps> = ({
  tabs,
  containerStyle,
  tabButtonStyle,
  onPress,
  active_tab,
}) => {
  return (
    <View style={containerStyle}>
      {/* Tab Buttons */}
      <View
        className="rounded-xl flex-row justify-between px-2 py-2 mb-6"
        style={{
          backgroundColor: colors.gray[50],
        }}
      >
        {tabs.map(tab => {
          const isActive = active_tab === tab.key;
          return (
            <TouchableOpacity
              key={tab.key}
              onPress={() => onPress(tab.key)} // <- send key back
              className={`flex-1 rounded-xl items-center ${
                isActive ? 'bg-green-100' : ''
              }`}
              style={tabButtonStyle}
            >
              <Text
                style={{
                  ...typography.link,
                  top: 1,
                  color: isActive
                    ? colors.secondary[500]
                    : colors.secondary[500],
                }}
              >
                {tab.label}
              </Text>
              {typeof tab.count !== 'undefined' && (
                <Text
                  style={{
                    ...typography.bodyXs,
                    bottom: 1,
                    color: isActive
                      ? colors.secondary[500]
                      : colors.secondary[500],
                  }}
                >
                  ({tab.count})
                </Text>
              )}
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Active Tab Content */}
      <View>{tabs.find(tab => tab.key === active_tab)?.content}</View>
    </View>
  );
};

export default Tabs;
