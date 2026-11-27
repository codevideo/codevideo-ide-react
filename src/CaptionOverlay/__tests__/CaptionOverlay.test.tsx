import React from 'react';
import { render } from '@testing-library/react';
import { Theme } from '@radix-ui/themes';
import { CaptionOverlay } from '../CaptionOverlay';

describe('CaptionOverlay', () => {
  it('shows the narration without its audio tags', () => {
    const { getByTestId } = render(<Theme><CaptionOverlay fontSizePx={40}
      captionText="[exaggerated clueless voice] uh, what is odd or even, I don't understand those words" /></Theme>);

    expect(getByTestId('caption-overlay').textContent).toBe("uh, what is odd or even, I don't understand those words");
  });

  it('keeps code in brackets, such as arr[0]', () => {
    const { getByTestId } = render(<Theme><CaptionOverlay captionText="Now arr[0] is [1, 2, 3]." /></Theme>);

    expect(getByTestId('caption-overlay').textContent).toBe('Now arr[0] is [1, 2, 3].');
  });

  it('draws nothing when the narration is only a tag or empty', () => {
    const { queryByTestId, rerender } = render(<Theme><CaptionOverlay captionText="[sighs]" /></Theme>);
    expect(queryByTestId('caption-overlay')).toBeNull();

    rerender(<Theme><CaptionOverlay captionText="" /></Theme>);
    expect(queryByTestId('caption-overlay')).toBeNull();
  });
});
