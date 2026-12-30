package com.cardemo;

import java.util.Objects;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpSession;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public final class CardDemoSessionContextController
{
	public record SessionContext(boolean authenticated, String role,
		String userId)
	{
		public SessionContext
		{
			Objects.requireNonNull(role, "role");
			Objects.requireNonNull(userId, "userId");
		}
	}

	@GetMapping("/api/session-context")
	public SessionContext context(HttpServletRequest request)
	{
		HttpSession session = request.getSession(false);
		Object principalValue = session == null ? null :
			session.getAttribute("authenticatedPrincipal");
		Object roleValue = session == null ? null :
			session.getAttribute("authenticatedRole");
		boolean authenticated = principalValue instanceof String principal &&
			!principal.isBlank();
		return new SessionContext(authenticated,
			roleValue instanceof String role ? role : "",
			authenticated ? ((String) principalValue).trim() : "");
	}
}
