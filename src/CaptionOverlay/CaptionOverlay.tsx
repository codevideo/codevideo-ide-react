import * as React from 'react';
import { Box, Flex, Text } from '@radix-ui/themes';
import { stripSpeechTags } from '@fullstackcraftllc/codevideo-types';

export interface ICaptionOverlayProps {
    captionText?: string;
    fontSizePx?: number;
}

export function CaptionOverlay(props: ICaptionOverlayProps) {
    const { captionText, fontSizePx } = props;
    // Audio tags like [whispers] tell the voice how to speak; they aren't words,
    // so captions leave them out. The caption state itself stays the raw speak
    // text, which is what narration clips are matched by.
    const shownText = captionText ? stripSpeechTags(captionText) : '';
    return (
        <>
            {shownText && (
                <Box
                    data-testid="caption-overlay"
                    style={{
                        width: '100%',
                        color: 'white',
                        position: 'absolute',
                        bottom: 65,
                        zIndex: 10001,
                    }}
                >
                    <Flex justify="center" align="center">
                        <Box style={{
                            maxWidth: '80%',
                            backgroundColor: 'var(--black-a9)',
                            // borderRadius: 'var(--radius-3)',
                            padding: '4px 8px',
                        }}>
                            {fontSizePx ? (
                                <Text style={{ fontSize: fontSizePx*1.5 }}>{shownText}</Text>
                            ) :
                                (
                                    <Text size="6">{shownText}</Text>
                                )
                            }
                        </Box>
                    </Flex>
                </Box>
            )}
        </>
    );
}
