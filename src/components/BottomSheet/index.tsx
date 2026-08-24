// src/components/BottomSheetComponent.tsx
import React, {
  forwardRef,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';
import {
  BottomSheetBackdrop,
  BottomSheetModal,
  BottomSheetScrollView,
  BottomSheetView,
} from '@gorhom/bottom-sheet';
import { verticalScale } from '@/utils/screenSize';

export interface BottomSheetRef {
  open: (content: React.ReactNode, snapPoints?: (string | number)[]) => void;
  close: () => void;
}

const BottomSheetComponent = forwardRef<BottomSheetRef>((_, ref) => {
  const bottomSheetRef = useRef<BottomSheetModal>(null);
  const [content, setContent] = useState<React.ReactNode>(null);
  const [snapPoints, setSnapPoints] = useState<(string | number)[]>([
    '50%',
    '90%',
  ]); // opens at 50%

  useImperativeHandle(ref, () => ({
    open: (node, snaps = ['50%', '90%']) => {
      setContent(node);
      setSnapPoints(snaps);
      requestAnimationFrame(() => bottomSheetRef.current?.present());
    },
    close: () => bottomSheetRef.current?.dismiss(),
  }));

  return (
    <BottomSheetModal
      ref={bottomSheetRef}
      snapPoints={snapPoints}
      index={1} // start at 50%
      enablePanDownToClose={false}
      onDismiss={() => setContent(null)}
      backdropComponent={props => <BottomSheetBackdrop {...props} />}
    >
      <BottomSheetScrollView
        style={{ backgroundColor: '#fff', padding: verticalScale(17), paddingBottom: verticalScale(20) }}
      >
        {content}
      </BottomSheetScrollView>
    </BottomSheetModal>
  );
});

export default BottomSheetComponent;
