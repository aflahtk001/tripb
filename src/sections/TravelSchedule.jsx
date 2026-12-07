import { useEffect, useMemo, useRef, useState } from 'react';
import { waLink } from '../data/site';
import Icon from '../components/Icon';
import { Picture } from '../components/Picture';
import { Eyebrow, Pill, SplitLines } from '../components/Primitives';

const TIME_ZONE = 'Asia/Kolkata';
const TOTAL_DAYS = 7;

function getVarkalaNow(date = new Date()) {
  try {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: TIME_ZONE,
      year: 'numeric',
      month: 'numeric',
      day: 'numeric',
      hour: 'numeric',
      minute: 'numeric',
      hour12: false,
    }).formatToParts(date);

    const map = {};
    for (const p of parts) {
      if (p.type !== 'literal') map[p.type] = Number(p.value);
    }

    const hours = map.hour === 24 ? 0 : map.hour;
    const minutes = map.minute;
    const formattedTime = new Intl.DateTimeFormat('en-US', {
      timeZone: TIME_ZONE,
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    }).format(date);

    return {
      year: map.year,
      month: map.month,
      day: map.day,
      hours,
      minutes,
      minutesOfDay: hours * 60 + minutes,
      formattedTime,
    };
  } catch {
    const hours = date.getHours();
    const minutes = date.getMinutes();
    return {
      year: date.getFullYear(),
      month: date.getMonth() + 1,
      day: date.getDate(),
      hours,
      minutes,
      minutesOfDay: hours * 60 + minutes,
      formattedTime: date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }),
    };
  }
}

function buildDayMeta(baseNow, dayOffset) {
  const utcDate = new Date(Date.UTC(baseNow.year, baseNow.month - 1, baseNow.day + dayOffset, 12, 0, 0));
  const weekday = new Intl.DateTimeFormat('en-US', { timeZone: 'UTC', weekday: 'short' }).format(utcDate);
  const monthDay = new Intl.DateTimeFormat('en-US', { timeZone: 'UTC', month: 'short', day: 'numeric' }).format(utcDate);

  let label = `${weekday}, ${monthDay}`;
  if (dayOffset === 0) label = 'Today';
  else if (dayOffset === 1) label = 'Tomorrow';

  return {
    dayOffset,
    dayNumber: `Day ${String(dayOffset + 1).padStart(2, '0')}`,
    label,
    weekday,
    monthDay,
    fullDate: `${weekday}, ${monthDay}`,
  };
}

function isSlotDeparted(slot, dayOffset, minutesOfDay) {
  if (dayOffset > 0) return false;
  return minutesOfDay >= slot.cutoffMinutes;
}

function findNextAvailable(slots, minutesOfDay) {
  const todayIdx = slots.findIndex((s) => minutesOfDay < s.cutoffMinutes);
  if (todayIdx !== -1) {
    return { dayOffset: 0, slotIndex: todayIdx };
  }
  return { dayOffset: 1, slotIndex: 0 };
}

export default function TravelSchedule({
  id = 'schedule',
  kicker = 'Daily schedule',
  title = 'Tour timings & slots',
  service = 'kayaking',
  location = 'Paravoor Lake & Kappil Mangroves',
  slots = [],
  note,
}) {
  const [now, setNow] = useState(() => getVarkalaNow());
  const nextAvailable = useMemo(() => findNextAvailable(slots, now.minutesOfDay), [slots, now.minutesOfDay]);

  const [selection, setSelection] = useState(() => nextAvailable);
  const [manualOverride, setManualOverride] = useState(false);
  const [animSeq, setAnimSeq] = useState(0);
  const dayTabRefs = useRef([]);

  // Keep Varkala clock live; auto-advance if the user hasn't picked a manual slot.
  useEffect(() => {
    const idTimer = setInterval(() => {
      const latest = getVarkalaNow();
      setNow(latest);
      if (!manualOverride) {
        const nextPos = findNextAvailable(slots, latest.minutesOfDay);
        setSelection((prev) => {
          if (prev.dayOffset === nextPos.dayOffset && prev.slotIndex === nextPos.slotIndex) return prev;
          setAnimSeq((s) => s + 1);
          return nextPos;
        });
      }
    }, 30000);
    return () => clearInterval(idTimer);
  }, [manualOverride, slots]);

  const days = useMemo(
    () => Array.from({ length: TOTAL_DAYS }, (_, i) => buildDayMeta(now, i)),
    [now]
  );

  const activeDay = days[selection.dayOffset] || days[0];
  const activeSlot = slots[selection.slotIndex] || slots[0];
  const remainingTodayCount = useMemo(
    () => slots.filter((s) => !isSlotDeparted(s, 0, now.minutesOfDay)).length,
    [slots, now.minutesOfDay]
  );

  if (!activeSlot) return null;

  const activeSlotDeparted = isSlotDeparted(activeSlot, selection.dayOffset, now.minutesOfDay);
  const isNextLaunch =
    selection.dayOffset === nextAvailable.dayOffset && selection.slotIndex === nextAvailable.slotIndex;

  // If the user inspects a departed slot on Today, direct the booking CTA to Tomorrow's same slot.
  const bookingDay = activeSlotDeparted ? days[1] : activeDay;
  const bookingItem = `${activeSlot.title} (${activeSlot.time} · ${activeSlot.period}) on ${bookingDay.fullDate}`;
  const bookingHref = waLink(service, bookingItem);

  const isFirstStep =
    selection.dayOffset < nextAvailable.dayOffset ||
    (selection.dayOffset === nextAvailable.dayOffset && selection.slotIndex <= nextAvailable.slotIndex);
  const isLastStep = selection.dayOffset === TOTAL_DAYS - 1 && selection.slotIndex === slots.length - 1;

  const selectPosition = (dayOffset, slotIndex, isManual = true) => {
    const clampedDay = Math.max(0, Math.min(TOTAL_DAYS - 1, dayOffset));
    const clampedSlot = Math.max(0, Math.min(slots.length - 1, slotIndex));
    setSelection({ dayOffset: clampedDay, slotIndex: clampedSlot });
    setManualOverride(isManual);
    setAnimSeq((s) => s + 1);
  };

  const handleStep = (delta) => {
    if (delta > 0) {
      if (selection.slotIndex < slots.length - 1) {
        selectPosition(selection.dayOffset, selection.slotIndex + 1);
      } else if (selection.dayOffset < TOTAL_DAYS - 1) {
        selectPosition(selection.dayOffset + 1, 0);
      }
    } else if (delta < 0) {
      if (selection.slotIndex > 0) {
        selectPosition(selection.dayOffset, selection.slotIndex - 1);
      } else if (selection.dayOffset > 0) {
        selectPosition(selection.dayOffset - 1, slots.length - 1);
      }
    }
  };

  const handleSelectDay = (dayOffset) => {
    if (dayOffset === 0) {
      const firstOpenToday = slots.findIndex((s) => !isSlotDeparted(s, 0, now.minutesOfDay));
      selectPosition(0, firstOpenToday !== -1 ? firstOpenToday : 0);
    } else {
      selectPosition(dayOffset, 0);
    }
  };

  const handleJumpToLive = () => {
    selectPosition(nextAvailable.dayOffset, nextAvailable.slotIndex, false);
  };

  const nextStepLabel = (() => {
    if (isLastStep) return 'End of 7-day window';
    if (selection.slotIndex < slots.length - 1) {
      return `Next: ${slots[selection.slotIndex + 1].time}`;
    }
    const nextDay = days[selection.dayOffset + 1];
    return `Next day: ${nextDay.label === 'Tomorrow' ? 'Tomorrow' : nextDay.fullDate}`;
  })();

  let statusBadge = 'Available';
  let statusTone = 'open';
  if (activeSlotDeparted) {
    statusBadge = 'Departed today';
    statusTone = 'past';
  } else if (isNextLaunch) {
    statusBadge = activeSlot.isWindow ? 'Open now · Best window' : 'Next launch';
    statusTone = 'live';
  } else if (selection.dayOffset === 0) {
    statusBadge = 'Upcoming today';
    statusTone = 'open';
  } else {
    statusBadge = `${activeDay.label} · Open`;
    statusTone = 'open';
  }

  const nextLaunchSlot = slots[nextAvailable.slotIndex];
  const nextLaunchDay = days[nextAvailable.dayOffset];

  return (
    <section className="wrap block travel-sched" id={id || undefined} aria-labelledby={`${id}-title`}>
      <div className="travel-sched__panel">
        <div className="travel-sched__head">
          <div className="travel-sched__heading">
            <Eyebrow>{kicker}</Eyebrow>
            <SplitLines text={title} id={`${id}-title`} />
          </div>
          <div className="travel-sched__clock-card" aria-live="polite">
            <div className="travel-sched__clock-top">
              <span className="travel-sched__pulse" aria-hidden="true" />
              <span>Varkala local time</span>
              <strong>{now.formattedTime} IST</strong>
            </div>
            <p className="travel-sched__clock-sub">
              Next departure:{' '}
              <strong>
                {nextLaunchDay.label} · {nextLaunchSlot.time}
              </strong>
            </p>
          </div>
        </div>

        <div className="travel-sched__days-wrap">
          <div className="travel-sched__days" role="tablist" aria-label="Select departure day">
            {days.map((d, idx) => {
              const isSelected = selection.dayOffset === d.dayOffset;
              const openCount = d.dayOffset === 0 ? remainingTodayCount : slots.length;
              const isWrapped = d.dayOffset === 0 && openCount === 0;
              return (
                <button
                  key={d.fullDate}
                  ref={(el) => {
                    dayTabRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`travel-day${isSelected ? ' is-active' : ''}${isWrapped ? ' is-wrapped' : ''}`}
                  onClick={() => handleSelectDay(d.dayOffset)}
                  onKeyDown={(e) => {
                    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
                    e.preventDefault();
                    const dir = e.key === 'ArrowRight' ? 1 : -1;
                    const nextIdx = (idx + dir + days.length) % days.length;
                    handleSelectDay(nextIdx);
                    dayTabRefs.current[nextIdx]?.focus();
                  }}
                >
                  <span className="travel-day__meta">
                    <span>{d.dayNumber}</span>
                    <span>{d.monthDay}</span>
                  </span>
                  <strong className="travel-day__label">{d.label}</strong>
                  <span className="travel-day__status">
                    {isWrapped
                      ? 'Today wrapped'
                      : d.dayOffset === 0
                        ? `${openCount} ${openCount === 1 ? 'slot' : 'slots'} left`
                        : `${openCount} daily slots`}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="travel-sched__stage">
          <article
            key={animSeq}
            className={`travel-pass travel-pass--${activeSlot.tone || 'morning'}`}
            aria-label={`${activeSlot.title} on ${activeDay.fullDate} at ${activeSlot.time}`}
          >
            <div className="travel-pass__media">
              <Picture photo={activeSlot.photo} />
              <div className="travel-pass__chips">
                <span className="chip">
                  <Icon name="calendar" />
                  <span>
                    {activeDay.label} · {activeDay.fullDate}
                  </span>
                </span>
                <span className="chip chip--solid">{activeSlot.period}</span>
              </div>
              <div className="travel-pass__media-foot">
                <span className="travel-pass__place">
                  <Icon name="pin" />
                  <span>{location}</span>
                </span>
              </div>
            </div>

            <div className="travel-pass__divider" aria-hidden="true">
              <span />
            </div>

            <div className="travel-pass__body">
              <div className="travel-pass__time-row">
                <div className="travel-pass__time-group">
                  <span className="travel-pass__kicker">Departure window</span>
                  <strong className="travel-pass__time">{activeSlot.time}</strong>
                </div>
                <span className={`travel-pass__badge travel-pass__badge--${statusTone}`}>{statusBadge}</span>
              </div>

              <h3 className="travel-pass__title">{activeSlot.title}</h3>
              <p className="travel-pass__desc">{activeSlot.note}</p>

              <dl className="travel-pass__facts">
                <div>
                  <dt>Duration</dt>
                  <dd>{activeSlot.duration}</dd>
                </div>
                <div>
                  <dt>Route &amp; feel</dt>
                  <dd>{activeSlot.route}</dd>
                </div>
              </dl>

              <div className="travel-pass__foot">
                <Pill
                  label={
                    activeSlotDeparted
                      ? `Book ${activeSlot.time} for Tomorrow`
                      : `Book ${activeDay.label === 'Today' || activeDay.label === 'Tomorrow' ? activeDay.label : activeDay.monthDay} Slot`
                  }
                  href={bookingHref}
                  variant="light"
                  icon="wa"
                />
                <div className="travel-pass__nav" role="group" aria-label="Step through departure slots">
                  <button
                    type="button"
                    className="travel-pass__step"
                    aria-label="Previous departure slot"
                    disabled={isFirstStep}
                    onClick={() => handleStep(-1)}
                  >
                    <Icon name="arrowLeft" />
                  </button>
                  <button
                    type="button"
                    className="travel-pass__step travel-pass__step--next"
                    aria-label={nextStepLabel}
                    disabled={isLastStep}
                    onClick={() => handleStep(1)}
                  >
                    <span>{nextStepLabel}</span>
                    <Icon name="arrowRight" />
                  </button>
                </div>
              </div>
            </div>
          </article>

          <div className="travel-timeline">
            <div className="travel-timeline__head">
              <div>
                <span className="travel-timeline__eyebrow">
                  {activeDay.dayNumber} Itinerary
                </span>
                <h3>
                  {activeDay.label} · {activeDay.fullDate}
                </h3>
              </div>
              {!isNextLaunch ? (
                <button type="button" className="travel-timeline__live-btn" onClick={handleJumpToLive}>
                  Jump to next launch
                </button>
              ) : (
                <span className="travel-timeline__hint">Live next departure</span>
              )}
            </div>

            {selection.dayOffset === 0 && remainingTodayCount === 0 ? (
              <div className="travel-timeline__banner">
                <p>
                  All departures for today have sailed (past 6:00 PM IST).{' '}
                  <button type="button" onClick={() => handleSelectDay(1)}>
                    Switch to Tomorrow ({days[1].fullDate}) →
                  </button>
                </p>
              </div>
            ) : null}

            <ol className="travel-timeline__list">
              {slots.map((slot, idx) => {
                const isSelected = selection.slotIndex === idx;
                const departed = isSlotDeparted(slot, selection.dayOffset, now.minutesOfDay);
                const isNext =
                  selection.dayOffset === nextAvailable.dayOffset && idx === nextAvailable.slotIndex;

                return (
                  <li
                    key={slot.id}
                    className={`travel-slot${isSelected ? ' is-active' : ''}${departed ? ' is-departed' : ''}`}
                  >
                    <button
                      type="button"
                      className="travel-slot__btn"
                      aria-current={isSelected ? 'true' : undefined}
                      onClick={() => selectPosition(selection.dayOffset, idx)}
                    >
                      <span className="travel-slot__node" aria-hidden="true" />
                      <span className="travel-slot__main">
                        <span className="travel-slot__top">
                          <strong className="travel-slot__time">{slot.time}</strong>
                          <span className="travel-slot__period">{slot.period}</span>
                          {isNext ? (
                            <span className="travel-slot__tag travel-slot__tag--live">Next Launch</span>
                          ) : departed ? (
                            <span className="travel-slot__tag travel-slot__tag--past">Departed</span>
                          ) : null}
                        </span>
                        <span className="travel-slot__title">{slot.title}</span>
                        <span className="travel-slot__route">{slot.route}</span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>

            {selection.dayOffset < TOTAL_DAYS - 1 ? (
              <button
                type="button"
                className="travel-timeline__next-day"
                onClick={() => handleSelectDay(selection.dayOffset + 1)}
              >
                <span>
                  After 6:00 PM · Continue to{' '}
                  <strong>
                    {days[selection.dayOffset + 1].label === 'Tomorrow'
                      ? `Tomorrow (${days[selection.dayOffset + 1].fullDate})`
                      : days[selection.dayOffset + 1].fullDate}
                  </strong>
                </span>
                <Icon name="arrowRight" />
              </button>
            ) : null}
          </div>
        </div>

        {note ? <p className="muted small travel-sched__note">{note}</p> : null}
      </div>
    </section>
  );
}
