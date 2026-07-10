import { Message, ContextWindow } from '../types';

/**
 * Manages the conversation context window.
 * Phase 1: Simple FIFO trim with configurable max message count.
 */
export class ContextManager {
  private context: ContextWindow;

  constructor(maxMessages: number = 20) {
    this.context = {
      messages: [],
      maxMessages,
      trimStrategy:import { Message, ContextWindow } from '../types';

/**
 * Manages the conversation context window.
 * Phase 1: Simple FIFO trim with configurable max message count.
 */
export class ContextManager {
  private context: ContextWindow;

  constructor(maxMessages: number = 20) {
    this.context = {
      messages: [],
      maxMessages,
      trimStrategy:
    }
  }