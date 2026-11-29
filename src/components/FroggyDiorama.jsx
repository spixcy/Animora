import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { mountFroggyScene } from '../lib/froggyScene';

export const FroggyDiorama = forwardRef(function FroggyDiorama({ stageBgMode = 'hero' }, ref) {
  const stageRef = useRef(null);
  const controllerRef = useRef(null);

  const [ready, setReady] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return undefined;

    const controller = mountFroggyScene(el, {
      onReady: () => {
        setReady(true);
      },
      onError: (err) => {
        console.error('Froggy 3D initialization error:', err);
        setErrorMsg('WebGL could not initialize in this browser preview.');
      },
    });

    controllerRef.current = controller;

    return () => {
      controllerRef.current = null;
      controller.dispose();
    };
  }, []);

  useImperativeHandle(ref, () => ({
    focusCamera: (presetKey) => {
      controllerRef.current?.transitionCameraTo(presetKey);
    },
  }));

  return (
    <div className={`froggy-stage-wrap froggy-stage-wrap--${stageBgMode}`}>
      <div
        ref={stageRef}
        className="froggy-canvas-stage"
        aria-label="Interactive 3D Froggy Puddle Store diorama"
      />

      {!ready && (
        <div className="froggy-loader">
          <div className="froggy-loader-card">
            {!errorMsg ? (
              <>
                <span className="froggy-spinner" aria-hidden="true" />
                <span>Crafting Froggy Puddle Store...</span>
              </>
            ) : (
              <span>{errorMsg}</span>
            )}
          </div>
        </div>
      )}
    </div>
  );
});
