# 🧪 Chat Application - Testing Scenarios

## Scenario 1: One-on-One Chat

### Setup
- **User 1:** Alice (alice@example.com)
- **User 2:** Bob (bob@example.com)

### Test Steps

#### Window 1 (Alice):
```
1. Go to http://localhost:5173
2. Click "Sign Up"
3. Enter:
   - Name: Alice
   - Email: alice@example.com
   - Password: Password123
   - Avatar: (default or upload)
4. Click "Create Account"
5. Wait for redirect to /chats
6. Click "+" to create new chat
7. Search for "bob"
8. Select Bob from results
9. Chat window opens
```

#### Window 2 (Bob) - Incognito Window:
```
1. Go to http://localhost:5173
2. Click "Sign Up"
3. Enter:
   - Name: Bob
   - Email: bob@example.com
   - Password: Password456
   - Avatar: (default or upload)
4. Click "Create Account"
5. Wait for redirect to /chats
```

#### Alice Sends Message:
```
Window 1 (Alice):
1. Type: "Hi Bob! How are you?"
2. Press Enter
3. Message appears on right (sent) ✅
4. Color: Accent color (blue)
```

#### Bob Receives Message:
```
Window 2 (Bob):
1. If chat is open:
   - Message appears instantly! ✅
   - Aligned on left (received)
   - Color: Gray
   - Shows Alice's name
   - Shows timestamp
2. If chat is closed:
   - Notification appears in chat list ✅
```

#### Bob Replies:
```
Window 2 (Bob):
1. Type: "Great! Just working"
2. Press Enter
3. Message sent ✅
```

#### Alice Sees Reply:
```
Window 1 (Alice):
1. Bob's message appears instantly ✅
2. Shows on left side
3. Shows "Bob" as sender
4. Timestamp visible
```

**Result: ✅ Real-time one-on-one chat working!**

---

## Scenario 2: Typing Indicators

### Setup
- Same chat as Scenario 1

### Test Steps

#### Alice Watches Bob Type:
```
Window 2 (Bob):
1. Click in message input field
2. Type slowly: "I'm working..."
3. Stop typing mid-sentence

Window 1 (Alice):
1. Below chat name, see: "typing..." ✅
2. When Bob stops typing (wait 3 sec)
3. Status changes back to "online" ✅
```

#### Verify Multiple Typing Sessions:
```
Bob types: "How about you?"
→ Alice sees "typing..."

Bob stops
→ After 3 sec, Alice sees "online"

Bob types again: "Free tomorrow?"
→ Alice sees "typing..." again ✅

Test passes!
```

**Result: ✅ Typing indicators working!**

---

## Scenario 3: Group Chat

### Setup
- User 1: Alice
- User 2: Bob
- User 3: Charlie (new account)

### Create Group Chat

#### Alice Creates Group:
```
Window 1 (Alice):
1. Click "+" button
2. Click "Create Group Chat"
3. Enter name: "Project Team"
4. Search and add "Bob"
5. Search and add "Charlie"
6. Click "Create Chat"
```

#### Verify in All Windows:
```
Window 1 (Alice):
- Group "PROJECT TEAM" appears in chat list
- Header shows group name

Window 2 (Bob):
- If in chat list: gets notification ✅
- Sees group "PROJECT TEAM"

Window 3 (Charlie):
- If in chat list: gets notification ✅
- Sees group "PROJECT TEAM"
```

### Send Group Messages

#### Alice Sends Group Message:
```
Window 1 (Alice):
1. Type: "Team meeting in 5 min!"
2. Send

Window 2 (Bob):
- Message appears instantly ✅
- Shows Alice as sender

Window 3 (Charlie):
- Message appears instantly ✅
- Shows Alice as sender
```

#### Bob Replies:
```
Window 2 (Bob):
1. Type: "Ready!"
2. Send

Window 1 (Alice):
- Sees Bob's message

Window 3 (Charlie):
- Sees Bob's message
```

#### Charlie Replies:
```
Window 3 (Charlie):
1. Type: "I'll be there!"
2. Send

Window 1 (Alice):
- Sees Charlie's message

Window 2 (Bob):
- Sees Charlie's message
```

**Result: ✅ Group chat real-time messaging working!**

---

## Scenario 4: Message Persistence

### Setup
- Existing chat with messages

### Test Steps

#### Verify Messages Stay After Refresh

```
Before Refresh:
- 5 messages visible in chat
- Last message from 2 minutes ago

Window Refresh:
Window 1 (Alice):
- Press F5
- Wait for page to reload
- Click on the same chat

After Refresh:
- All 5 messages still visible ✅
- Messages in same order
- Timestamps still correct
- No messages lost
```

#### Send Message After Refresh

```
After page reloads:
1. Type: "Still here?"
2. Send
3. Message appears ✅
4. Window 2 receives it instantly ✅
```

**Result: ✅ Message persistence working!**

---

## Scenario 5: Notifications

### Setup
- Alice and Bob in separate chats
- Both logged in

### Test Steps

#### Bob Receives Notification

```
Window 2 (Bob):
1. In chat list (not in Alice's chat)
2. See chat list with previous chats

Window 1 (Alice):
1. Send message: "Bob, you there?"

Window 2 (Bob):
- Chat with Alice has:
  - Bold/highlighted appearance
  - Message preview showing
  - Notification indicator ✅

Bob clicks the chat:
- Message appears
- Notification clears ✅
```

#### Multiple Notifications

```
Window 1 (Alice):
- Send message 1: "Hello"
- Send message 2: "Testing notifications"

Window 2 (Bob):
- In chat list (not opened)
- See notification count: 2 ✅
- See latest message preview

When Bob opens chat:
- Both messages visible
- Notification clears
```

**Result: ✅ Notification system working!**

---

## Scenario 6: Message Encryption

### Setup
- Any one-on-one or group chat

### Verify Encryption

#### Check Database:

```
Terminal 1 (MongoDB):
1. mongo

2. use chatApp

3. db.messages.findOne()

Expected result:
{
  _id: ObjectId(...),
  sender: ObjectId(...),
  content: "U2FsdGVkX1...encrypted...", ✅
  isEncrypted: true ✅
  chat: ObjectId(...),
  createdAt: Timestamp,
  ...
}

✅ Content is encrypted in database
```

#### Verify Decryption in UI:

```
Window 1 (Alice):
- Type: "Secret message 123"
- Send

Visible in chat:
- "Secret message 123" ✅ (not encrypted)
- Readable and clear

In database:
- "U2FsdGVkX1...encrypted..." (encrypted)

In Bob's window:
- Shows: "Secret message 123" ✅
- Decrypts properly
```

**Result: ✅ Encryption/Decryption working!**

---

## Scenario 7: User Search

### Setup
- Multiple users in database

### Test Steps

#### Search for User

```
Window 1:
1. Click "+" button
2. In search field, type: "bo"
3. Results show:
   - Bob ✅
   - Bobby (if exists)
   - Other names with "bo"
4. Click on "Bob"
5. Chat opens
```

#### Search Case Insensitive

```
Try searching:
- "BOB" → Shows Bob ✅
- "bob" → Shows Bob ✅
- "Bo" → Shows Bob ✅
- "BO" → Shows Bob ✅
```

**Result: ✅ User search working!**

---

## Scenario 8: Authentication

### Test Steps

#### Valid Login

```
1. Logout if logged in
2. Enter:
   - Email: alice@example.com
   - Password: Password123
3. Click "Login"
4. Redirected to /chats ✅
5. Chats load ✅
```

#### Invalid Password

```
1. Logout
2. Enter:
   - Email: alice@example.com
   - Password: WrongPassword
3. Click "Login"
4. Error message appears: 
   "Incorrect email or password" ✅
5. Stay on login page
```

#### Invalid Email

```
1. Try to login with non-existent email
2. Error message appears ✅
3. Cannot access chats
```

#### Session Persistence

```
1. Login as Alice
2. Close browser tab
3. Open new tab
4. Go to http://localhost:5173
5. Automatically redirected to /chats ✅
6. Already logged in (from localStorage)
```

**Result: ✅ Authentication working!**

---

## Scenario 9: Performance Test

### Setup
- Chat with 50+ messages

### Test Steps

#### Load Performance

```
1. Open chat with many messages
2. Check loading time: < 2 seconds ✅
3. All messages visible
4. Scrolling smooth

Message count: 50+
Database query: < 500ms
UI render: < 1000ms
Total time: < 2 seconds ✅
```

#### Real-time Performance

```
Alice sends 5 messages quickly
1. "Message 1"
2. "Message 2"  
3. "Message 3"
4. "Message 4"
5. "Message 5"

Bob receives all 5:
- Instantly ✅
- All visible
- No lag
- No message loss
```

**Result: ✅ Performance acceptable!**

---

## Scenario 10: Edge Cases

### Test Steps

#### Empty Message

```
1. Click send with empty input
2. Nothing sent ✅
3. Input cleared
4. Error message (optional)
```

#### Very Long Message

```
1. Type 500+ character message
2. Message sends ✅
3. Displays properly ✅
4. Wraps correctly
5. No UI breaks
```

#### Special Characters

```
1. Send: "Hello! @#$%^&*()"
2. Displays correctly ✅

3. Send: "Emoji test 😀😃😄"
4. Emojis render ✅

5. Send: "Line\nBreaks\nTest"
6. Line breaks work ✅
```

#### Rapid Connections

```
1. Login
2. Logout
3. Login again
4. Very quick successive connections
5. No errors ✅
6. Socket reconnects properly ✅
```

**Result: ✅ Edge cases handled!**

---

## ✅ All Scenarios Passing?

If all scenarios work, your chat application is **production-ready**! 🎉

### Summary Checklist:
- ✅ One-on-one messaging
- ✅ Typing indicators
- ✅ Group chat
- ✅ Message persistence
- ✅ Notifications
- ✅ Encryption
- ✅ User search
- ✅ Authentication
- ✅ Performance
- ✅ Edge cases

**Congratulations! Your real-time chat app is fully functional! 🚀**
