'use client';

import * as React from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

type CarouselApi = ReturnType<typeof useEmblaCarousel>[1];

interface CarouselProps extends React.HTMLAttributes<HTMLDivElement> {
    opts?: Parameters<typeof useEmblaCarousel>[0];
    autoplay?: boolean;
    autoplayDelay?: number;
}

export function Carousel({
    opts,
    autoplay = false,
    autoplayDelay = 3000,
    className,
    children,
    ...props
}: CarouselProps) {
    const [emblaRef, emblaApi] = useEmblaCarousel(opts);
    const [canScrollPrev, setCanScrollPrev] = React.useState(false);
    const [canScrollNext, setCanScrollNext] = React.useState(false);

    const onSelect = React.useCallback((api: CarouselApi) => {
        if (!api) return;
        setCanScrollPrev(api.canScrollPrev());
        setCanScrollNext(api.canScrollNext());
    }, []);

    const scrollPrev = React.useCallback(() => {
        emblaApi?.scrollPrev();
    }, [emblaApi]);

    const scrollNext = React.useCallback(() => {
        emblaApi?.scrollNext();
    }, [emblaApi]);

    React.useEffect(() => {
        if (!emblaApi) return;
        onSelect(emblaApi);
        emblaApi.on('select', () => onSelect(emblaApi));
        emblaApi.on('reInit', () => onSelect(emblaApi));
    }, [emblaApi, onSelect]);

    React.useEffect(() => {
        if (!autoplay || !emblaApi) return;

        const interval = setInterval(() => {
            if (emblaApi.canScrollNext()) {
                emblaApi.scrollNext();
            } else {
                emblaApi.scrollTo(0);
            }
        }, autoplayDelay);

        return () => clearInterval(interval);
    }, [autoplay, autoplayDelay, emblaApi]);

    return (
        <div className={cn('relative', className)} {...props}>
            <div className="overflow-hidden" ref={emblaRef}>
                <div className="flex">{children}</div>
            </div>
            {canScrollPrev && (
                <Button
                    variant="outline"
                    size="icon"
                    className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full"
                    onClick={scrollPrev}
                >
                    <ChevronLeft className="h-4 w-4" />
                </Button>
            )}
            {canScrollNext && (
                <Button
                    variant="outline"
                    size="icon"
                    className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full"
                    onClick={scrollNext}
                >
                    <ChevronRight className="h-4 w-4" />
                </Button>
            )}
        </div>
    );
}

export function CarouselItem({
    className,
    ...props
}: React.HTMLAttributes<HTMLDivElement>) {
    return (
        <div
            className={cn('min-w-0 shrink-0 grow-0 basis-full', className)}
            {...props}
        />
    );
}
