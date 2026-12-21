<script>
  import {
    TYPE_ANSWER_CALL,
    TYPE_CALL_FORWARD,
    TYPE_CONDITIONS,
    TYPE_HANDLE_CALL,
    TYPE_HANGUP_CALL,
    TYPE_KEYPAD_ENTRY,
    TYPE_PLAY_AUDIO,
    TYPE_REQUEST,
    TYPE_SET_VARIABLES,
    TYPE_START_RECORDING,
    TYPE_STOP_RECORDING,
    TYPE_VOICEMAIL_RECORDING,
  } from './constants';
  let props = $props();
  let common = $derived({
    width: props.size ?? 14,
    height: props.size ?? 14,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    'stroke-width': 2.1,
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    'aria-hidden': true,
  });
</script>

{#if props.type === TYPE_HANDLE_CALL}<svg {...common}>
    <path d="M15.05 5A5 5 0 0 1 19 8.95"></path>
    <path d="M15.05 1A9 9 0 0 1 23 8.94"></path>
    <path
      d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"
    ></path>
  </svg>{:else if props.type === TYPE_ANSWER_CALL}<svg {...common}>
    <path
      d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"
    ></path>
  </svg>{:else if props.type === TYPE_HANGUP_CALL}<svg {...common}>
    <path
      d="M10.68 13.31a16 16 0 0 0 3.41 2.6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.42 19.42 0 0 1-3.33-2.67"
    ></path>
    <path
      d="M6.34 11.66a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 5.25 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L9.23 8.91"
    ></path>
    <line x1="2" y1="2" x2="22" y2="22"></line>
  </svg>{:else if props.type === TYPE_CALL_FORWARD}<svg {...common}>
    <polyline points="15 17 20 12 15 7"></polyline>
    <path d="M4 18v-2a4 4 0 0 1 4-4h12"></path>
  </svg>{:else if props.type === TYPE_PLAY_AUDIO}<svg {...common}>
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
    <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>
    <path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path>
  </svg>{:else if props.type === TYPE_KEYPAD_ENTRY}<svg {...common}>
    <rect x="4" y="3" width="4" height="4" rx="1"></rect>
    <rect x="10" y="3" width="4" height="4" rx="1"></rect>
    <rect x="16" y="3" width="4" height="4" rx="1"></rect>
    <rect x="4" y="10" width="4" height="4" rx="1"></rect>
    <rect x="10" y="10" width="4" height="4" rx="1"></rect>
    <rect x="16" y="10" width="4" height="4" rx="1"></rect>
    <rect x="10" y="17" width="4" height="4" rx="1"></rect>
  </svg>{:else if props.type === TYPE_REQUEST}<svg {...common}>
    <circle cx="12" cy="12" r="10"></circle>
    <line x1="2" y1="12" x2="22" y2="12"></line>
    <path
      d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"
    ></path>
  </svg>{:else if props.type === TYPE_SET_VARIABLES}<svg {...common}>
    <polyline points="16 18 22 12 16 6"></polyline>
    <polyline points="8 6 2 12 8 18"></polyline>
  </svg>{:else if props.type === TYPE_CONDITIONS}<svg {...common}>
    <line x1="6" y1="3" x2="6" y2="15"></line>
    <circle cx="18" cy="6" r="3"></circle>
    <circle cx="6" cy="18" r="3"></circle>
    <path d="M18 9a9 9 0 0 1-9 9"></path>
  </svg>{:else if props.type === TYPE_START_RECORDING}<svg {...common}>
    <circle cx="12" cy="12" r="9"></circle>
    <circle cx="12" cy="12" r="3.5" fill="currentColor" stroke="none"></circle>
  </svg>{:else if props.type === TYPE_STOP_RECORDING}<svg {...common}>
    <circle cx="12" cy="12" r="9"></circle>
    <rect x="9" y="9" width="6" height="6" rx="1" fill="currentColor" stroke="none"></rect>
  </svg>{:else if props.type === TYPE_VOICEMAIL_RECORDING}<svg {...common}>
    <circle cx="6" cy="12" r="4"></circle>
    <circle cx="18" cy="12" r="4"></circle>
    <line x1="6" y1="16" x2="18" y2="16"></line>
  </svg>{:else}<svg {...common}><circle cx="12" cy="12" r="5"></circle></svg>{/if}
